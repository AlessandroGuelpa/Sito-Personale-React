import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import ts from "typescript";

function signals(file, source) {
  const tree = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const counts = new Map();
  function walk(node) {
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(tree);
      const value = node.initializer?.getText(tree).replace(/^["']|["']$/g, "");
      if (
        [
          "aria-label",
          "aria-labelledby",
          "aria-describedby",
          "aria-controls",
          "aria-expanded",
          "onKeyDown",
          "htmlFor",
        ].includes(name) ||
        (name === "aria-live" && value !== "off") ||
        (name === "role" && ["alert", "status"].includes(value))
      ) {
        const key =
          name === "role" || name === "aria-live" ? name + "=" + value : name;
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    ts.forEachChild(node, walk);
  }
  walk(tree);
  return counts;
}

export function preserveAccessibility(file, before, after) {
  const current = signals(file, after);
  for (const [key, count] of signals(file, before)) {
    if ((current.get(key) ?? 0) < count)
      throw Error(
        file +
          ": preserve existing " +
          key +
          " for all interaction paths, including filtering without focus changes. Choose a different fix or skip.",
      );
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  for (const file of git(
    "diff",
    "--cached",
    "--name-only",
    "-z",
    "--",
    "src",
  ).split("\0")) {
    if (file.endsWith(".tsx"))
      preserveAccessibility(
        file,
        git("show", "HEAD:" + file),
        readFileSync(file, "utf8"),
      );
  }
}
