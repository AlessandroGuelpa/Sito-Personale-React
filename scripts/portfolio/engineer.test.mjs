import test from "node:test";
import assert from "node:assert/strict";
import { gate, inventory, render, checkDiff, ask } from "./engineer.mjs";
const file = "src/components/navbar.tsx",
  css = "src/styles/header.css";
const sources = { [file]: "alpha beta gamma delta", [css]: "a { color: red }" };
const edit = { file, before: "alpha", after: "start" };
const pr = {
  headRefName: "portfolio-agent/key",
  createdAt: "2026-12-14T11:00:00Z",
  state: "MERGED",
};
test("manual runs bypass the date, never pending review or budget", () => {
  const day = "2026-12-14";
  assert.ok(gate([pr], 1, day, false));
  assert.equal(gate([pr], 1, day, true), undefined);
  assert.ok(gate([{ ...pr, state: "OPEN" }], 1, day, true));
  assert.ok(gate([], 41, day, true));
});
test("inventory excludes CI, scripts, secrets, content and dependencies", () => {
  const files = inventory();
  assert.ok(
    files.includes(file) &&
      files.includes(css) &&
      files.includes("src/utils/seo.ts"),
  );
  assert.ok(
    files.every(
      (f) =>
        f.startsWith("src/") &&
        !f.includes("/data/") &&
        !f.includes("/config/"),
    ),
  );
});
test("multi-file edits use the original offsets", () => {
  const changed = render(sources, [
    edit,
    { file, before: "delta", after: "finish" },
    { file: css, before: "color: red", after: "color: blue" },
  ]);
  assert.equal(changed[file], "start beta gamma finish");
  assert.equal(changed[css], "a { color: blue }");
  assert.equal(sources[file], "alpha beta gamma delta");
});
test("reject path escapes, ambiguous, stale and overlapping edits", () => {
  for (const bad of [
    { ...edit, file: "../package.json" },
    { ...edit, file: "__proto__" },
    { ...edit, before: "missing" },
    edit,
    { ...edit, before: "alpha beta" },
  ])
    assert.throws(() => render(sources, [edit, bad]));
  assert.throws(() => render({ [file]: "alpha alpha" }, [edit]));
});
test("diff limits include deleted lines and network/injection guards", () => {
  const stats = "1\t1\t" + file;
  checkDiff(stats, "const visible = true", "code");
  for (const added of [
    "fetch('/api')",
    "dangerouslySetInnerHTML",
    "url(//host)",
    "import axios from 'axios'",
    "eval('1')",
  ])
    assert.throws(() => checkDiff(stats, added, "code"));
  assert.throws(() => checkDiff("1\t140\t" + file, "", "code"));
  assert.throws(() => checkDiff(stats, "", "seo"));
});
test("no call on oversized context, fail closed on API errors", async () => {
  const fail = async () => new Response(null, { status: 429 });
  await assert.rejects(ask({}, "", "x".repeat(65000), fail), /limite/);
  await assert.rejects(ask({}, "", "", fail), /429/);
});

import { parseResponse } from "./agent.mjs";
test("recognizes only the trailing JSON delimiter", () => {
  assert.deepEqual(parseResponse('{"files":[]}\n</|json|> '), { files: [] });
  for (const raw of ["{} {}", "[]", "null", "{} ignore", "{}\n</|json|>\n{}"])
    assert.throws(() => parseResponse(raw), /Invalid structured response/);
});

import { preserveAccessibility } from "./accessibility.mjs";
test("rejects loss of announcements even if pagination moves focus (PR 57)", () => {
  const original = '<h2 aria-live="polite" tabIndex={-1}>{count}</h2>';
  for (const updated of [
    "<h2 tabIndex={-1}>{count}</h2>",
    '<h2 aria-live="off">{count}</h2>',
  ])
    assert.throws(
      () => preserveAccessibility(file, original, updated),
      /aria-live/,
    );
  preserveAccessibility(file, original, original.replace("count", "total"));
});
test("fallback selects a second model and reports only API error codes", async () => {
  const request = async (_, options) => {
    assert.equal(JSON.parse(options.body).model, "gpt-5.4-mini");
    return Response.json(
      {
        error: {
          code: "invalid_request",
          param: "input",
          message: "private data",
        },
      },
      { status: 400 },
    );
  };
  await assert.rejects(ask({}, "", {}, request, true), {
    message: "OpenAI HTTP 400 invalid_request input",
  });
});

test("primary engineering request uses Terra with low reasoning and strict JSON output", async () => {
  const schema = {type: "object", properties: {focus: {type: "string"}}, required: ["focus"], additionalProperties: false};
  const request = async (url, opts) => {
    assert.equal(url, "https://api.openai.com/v1/responses");
    const body = JSON.parse(opts.body);
    assert.equal(body.model, "gpt-6.1-terra");
    assert.equal(body.reasoning.effort, "low");
    assert.deepEqual(body.text.format.schema, schema);
    assert.equal(body.text.format.strict, true);
    assert.equal(body.store, false);
    return Response.json({status: "completed", output: [{type: "reasoning"}, {type: "message", phase: "final_answer", content: [{type: "output_text", text: JSON.stringify({focus: "UI"})}]}]});
  };
  assert.deepEqual(await ask(schema, "plan", {}, request), {focus: "UI"});
});
