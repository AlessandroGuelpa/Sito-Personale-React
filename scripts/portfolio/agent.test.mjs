import test from "node:test";
import assert from "node:assert/strict";
import { select, propose, seoDescriptionIssue, InvalidSeoProposal } from "./agent.mjs";
const day = "2026-12-14";
const item = { route: "/blog/example", key: "abc", current: "Demo…" };
const report = { candidates: [item] };
const pr = {
  headRefName: "portfolio-agent/abc",
  state: "CLOSED",
  createdAt: "2026-11-10",
};
test("budget, duplicate and concurrent PR guards", () => {
  assert.equal(select(report, [], 40, day), item);
  for (const count of [0, 41, NaN])
    assert.equal(typeof select(report, [], count, day), "string");
  for (const p of [
    pr,
    { ...pr, headRefName: "portfolio-agent/x", state: "OPEN" },
    { ...pr, headRefName: "portfolio-agent/y", createdAt: day },
  ])
    assert.equal(typeof select(report, [p], 1, day), "string");
});
const mock = (data) => async (_, opts) => {
  const payload = JSON.parse(opts.body);
  assert.equal(payload.store, false);
  assert.equal(payload.model, "gpt-6.1-terra");
  assert.equal(payload.reasoning.effort, "low");
  assert.equal(payload.text.format.strict, true);
  return Response.json({
    status: "completed",
    output: [
      {
        type: "message",
        content: [{ type: "output_text", text: JSON.stringify(data) }],
      },
    ],
  });
};
test("skip, invalid output and HTTP errors", async () => {
  assert.equal(
    await propose(item, "test", mock({ action: "skip", description: "" })),
    null,
  );
  await assert.rejects(
    propose(
      item,
      "test",
      mock({ action: "replace", description: "https://example.org" }),
    ),
  );
  await assert.rejects(
    propose(item, "test", async () => new Response(null, { status: 429 })),
    /429/,
  );
});
test("model cannot choose target", async () => {
  await assert.rejects(
    propose(
      item,
      "test",
      mock({ action: "replace", description: "Test.", route: "/other" }),
    ),
    /schema mismatch/,
  );
});

import { budgetedRequest, decode } from "./agent.mjs";
const schema = {
  type: "object",
  properties: {
    focus: { type: "string" },
    files: { type: "array", items: { type: "string" } },
  },
};
const output = (...parts) => ({
  status: "completed",
  output: [
    { type: "reasoning" },
    {
      type: "message",
      content: parts.map((text) => ({ type: "output_text", text })),
    },
  ],
});
const plan = { focus: "UI", files: ["src/pages/index.tsx"] };
const raw = JSON.stringify(plan);
test("split content, JSON fences and end tokens", () => {
  for (const text of [
    raw,
    "```json\n" + raw + "\n```",
    "<|json|>" + raw + "</|json|>",
  ])
    assert.deepEqual(
      decode(output(text.slice(0, 9), text.slice(9)), schema),
      plan,
    );
  for (const text of [
    raw + raw,
    "secret " + raw,
    '{"focus":"UI","files":[1]}',
    '{"files":[]}',
  ])
    assert.throws(
      () => decode(output(text), schema),
      /Invalid structured response/,
    );
});
test("retry malformed plan within shared budget, never retry refusal or HTTP error", async () => {
  const api = budgetedRequest(0, async (text) => output(text));
  assert.deepEqual(
    await api.run("plan", async (retry) =>
      decode(await api.send(retry ? raw : "bad"), schema),
    ),
    plan,
  );
  assert.equal(api.used, 2);
  await assert.rejects(
    api.run("edit", async () => decode(await api.send("bad"), schema)),
    /malformed/,
  );
  assert.equal(api.used, 3);
  await assert.rejects(budgetedRequest(api.used).send(), /limit/);
  for (const err of ["Model refused request", "OpenAI HTTP 429"]) {
    let attempts = 0;
    await assert.rejects(
      budgetedRequest().run("plan", async () => {
        attempts++;
        throw Error(err);
      }),
      new RegExp(err),
    );
    assert.equal(attempts, 1);
  }
});
test("a second invalid plan stops without copying the raw output to logs", async () => {
  const api = budgetedRequest(0, async () => output("sensitive"));
  await assert.rejects(
    api.run("plan", async () => decode(await api.send(), schema)),
    (e) => !e.message.includes("sensitive"),
  );
  assert.equal(api.used, 2);
});
test("selects explicit final answer and rejects ambiguous output", () => {
  const message = output(raw).output[1];
  const response = {
    status: "completed",
    output: [
      { ...message, phase: "commentary" },
      { ...message, phase: "final_answer" },
    ],
  };
  assert.deepEqual(decode(response, schema), plan);
  assert.throws(
    () => decode({ ...response, output: [message, message] }, schema),
    /message count/,
  );
});

test("SEO validation agrees with audit and rejects invalid descriptions before writing", async () => {
  const valid = "Una guida pratica alla progettazione di componenti React accessibili, riutilizzabili e compatibili con i browser moderni.";
  const invalid = [
    ["Troppo breve.", "invalid length, punctuation or characters"],
    ["a".repeat(160) + ".", "invalid length, punctuation or characters"],
    [valid.slice(0, -1) + ";.", "invalid length, punctuation or characters"],
    [valid.slice(0, -1) + " ✅.", "invalid length, punctuation or characters"],
    [valid.slice(0, -1) + "...", "URL or ellipsis"],
    [valid.slice(0, -1) + " https://example.org.", "URL or ellipsis"],
    [valid.slice(0, -1), "invalid length, punctuation or characters"],
  ];
  for (const [description, issue] of invalid) {
    assert.equal(seoDescriptionIssue(description, item.current, new Set()), issue);
    await assert.rejects(
      propose(item, "test", mock({ action: "replace", description })),
      (error) => error instanceof InvalidSeoProposal && error.message.endsWith(issue),
    );
  }
  assert.equal(seoDescriptionIssue(valid, item.current, new Set()), null);
  const existing = new Set([valid]);
  assert.equal(seoDescriptionIssue(valid, item.current, existing), "duplicate description");
  assert.equal(seoDescriptionIssue(valid, item.current, new Map([[valid, 1]])), "duplicate description");
  assert.equal(seoDescriptionIssue(valid, valid, new Set()), "unchanged description");
  await assert.rejects(
    propose(item, "test", mock({ action: "replace", description: valid }), existing),
    /duplicate description/,
  );
  const proposal = await propose(item, "test", mock({ action: "replace", description: valid }));
  assert.equal(proposal.description, valid);
  assert.equal(proposal.route, item.route);
  assert.equal(proposal.key, item.key);
});

import { estimateTerraCost } from "./agent.mjs";
test("Terra cost estimate uses uncached and cached standard rates and long context", () => {
  assert.equal(estimateTerraCost({input_tokens: 15000, output_tokens: 3000}), .03);
  assert.equal(estimateTerraCost({input_tokens: 300000, output_tokens: 1000, input_tokens_details: {cached_tokens: 100000}}), .4175);
  assert.equal(estimateTerraCost({input_tokens: 100, output_tokens: 20, input_tokens_details: {cached_tokens: 101}}), null);
  assert.equal(estimateTerraCost(undefined), null);
});
