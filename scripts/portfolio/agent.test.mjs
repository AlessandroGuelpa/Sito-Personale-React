import test from "node:test";
import assert from "node:assert/strict";
import { select, propose } from "./agent.mjs";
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
  assert.equal(JSON.parse(opts.body).store, false);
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
  assert.equal(await propose(item, "test", mock({ action: "skip" })), null);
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
  const result = await propose(
    item,
    "test",
    mock({ action: "replace", description: "Test.", route: "/other" }),
  );
  assert.equal(result.route, item.route);
});
