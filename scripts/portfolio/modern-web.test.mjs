import test from "node:test";
import assert from "node:assert/strict";
import { compactFindings, relevantGuidance } from "./modern-web.mjs";

const file = "src/components/Menu.tsx";
const report = { guides: [{ guideId: "dialog", rules: [{
  summary: "Review modal", verifierRubric: { keepWhen: ["custom modal"], dropWhen: ["fallback"] },
  findings: [{ file, line: 12, message: "candidate" }, { file: "scripts/private.mjs", line: 1 }],
}]}] };

test("only permitted source paths reach planning; rubric is retained", () => {
  const result = compactFindings(report, [file]);
  assert.equal(result.length, 1);
  assert.equal(result[0].file, file);
  assert.deepEqual(result[0].verifierRubric.dropWhen, ["fallback"]);
  assert.deepEqual(compactFindings(report, [file], 10), []);
  assert.deepEqual(compactFindings({error: "failed", guides: report.guides}, [file]), []);
});

test("guidance is relevant, complete, bounded and optional", () => {
  const findings = compactFindings(report, [file]);
  const guide = "--- Guide for dialog ---\nKeep fallback.";
  assert.deepEqual(relevantGuidance(findings, [file], () => guide), {dialog: guide});
  assert.deepEqual(relevantGuidance(findings, [], () => guide), {});
  assert.deepEqual(relevantGuidance(findings, [file], () => guide, 5), {});
  assert.deepEqual(relevantGuidance(findings, [file], () => "not a guide"), {});
});
