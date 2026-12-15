import { readFileSync } from "node:fs";

const bytes = (value) => Buffer.byteLength(JSON.stringify(value));
const validId = /^[a-z0-9][a-z0-9-]{0,100}$/;

export function compactFindings(report, files, limit = 5000) {
  const allowed = new Set(files);
  const items = [];
  if (report?.error || !Array.isArray(report?.guides)) return items;
  for (const guide of report.guides) {
    if (!validId.test(guide.guideId) || !Array.isArray(guide.rules)) continue;
    for (const rule of guide.rules) {
      if (!Array.isArray(rule.findings)) continue;
      for (const finding of rule.findings) {
        const file = finding.file?.replace(/^\.\//, "");
        if (!allowed.has(file) || !Number.isInteger(finding.line)) continue;
        const item = {
          guideId: guide.guideId,
          file,
          line: finding.line,
          summary: String(rule.summary ?? "").slice(0, 400),
          message: String(finding.message ?? "").slice(0, 300),
          verifierRubric: rule.verifierRubric,
        };
        if (bytes([...items, item]) <= limit) items.push(item);
        if (items.length >= 12) return items;
      }
    }
  }
  return items;
}

export function relevantGuidance(findings, files, load, limit = 9500) {
  const selected = new Set(files);
  const guides = {};
  for (const { guideId, file } of findings) {
    if (!selected.has(file) || !validId.test(guideId) || Object.hasOwn(guides, guideId)) continue;
    const guide = load(guideId);
    if (typeof guide !== "string" || !guide.includes("--- Guide for " + guideId + " ---")) continue;
    // Include whole guides only; never strip fallback or compatibility sections.
    if (bytes({ ...guides, [guideId]: guide }) <= limit) guides[guideId] = guide;
  }
  return guides;
}

export function readModernWeb(files) {
  try {
    const report = JSON.parse(readFileSync("mwg-report/scan.json", "utf8"));
    return compactFindings(report, files);
  } catch {
    return [];
  }
}

export function readGuidance(findings, files) {
  return relevantGuidance(findings, files, (id) => {
    try {
      return readFileSync("mwg-report/guides/" + id + ".txt", "utf8");
    } catch {
      return undefined;
    }
  });
}
