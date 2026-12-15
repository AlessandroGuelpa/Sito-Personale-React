import { readFileSync, writeFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { parseArgs } from "node:util";
import ts from "typescript";
import { seoDescriptionIssue } from "./agent.mjs";

const read = (file) => readFileSync(file, "utf8");
const readJSON = (file) => JSON.parse(read(file));
const routes = readJSON("dist/prerender-routes.json");
const pages = new Map();
const broken = new Set();
const large = new Map();
const descriptions = new Map();
const candidates = [];
const decode = (s) =>
  s.replace(
    /&(?:amp|lt|gt|quot|#x27|#39);/g,
    (m) =>
      ({
        "&amp;": "&",
        "&lt;": "<",
        "&gt;": ">",
        "&quot;": '"',
        "&#x27;": "'",
        "&#39;": "'",
      })[m],
  );

for (const route of routes) {
  const html = read(
    "dist/" + (route === "/" ? "index" : route.slice(1)) + ".html",
  );
  const tag = html.match(/<meta\b[^>]*name="description"[^>]*>/i)?.[0];
  const description = decode(tag?.match(/\bcontent="([^"]*)"/)?.[1] ?? "");
  pages.set(route, { html, description });
  descriptions.set(description, (descriptions.get(description) ?? 0) + 1);
}
for (const [route, { html }] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/g)) {
    const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    if (
      !path.startsWith("//") &&
      !pages.has(path) &&
      !path.includes(".") &&
      !path.startsWith("/api/")
    )
      broken.add(route + " → " + path);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*?\ssrc="(\/[\w./-]+)"/g)) {
    if (src.includes("..")) continue;
    const bytes = statSync("dist" + src, { throwIfNoEntry: false })?.size;
    if (bytes > 350000) large.set(src, bytes);
  }
}
function initializer(file, name) {
  const source = ts.createSourceFile(
    file,
    read(file),
    ts.ScriptTarget.Latest,
    true,
  );
  const statement = source.statements.find(
    (s) =>
      ts.isVariableStatement(s) &&
      s.declarationList.declarations[0].name.getText() === name,
  );
  const value = statement.declarationList.declarations[0].initializer;
  return ts.isAsExpression(value) ? value.expression : value;
}
const field = (obj, key) => obj.properties.find((p) => p.name?.text === key);
const slugs = initializer("src/config/locales.ts", "translatedArticleSlugs");
const english = initializer("src/data/blogPosts.en.ts", "englishBlogMetadata");
const italian = initializer("src/data/blogPosts.ts", "blogPosts");
for (const article of italian.elements) {
  const id = field(article, "id")?.initializer.text;
  const slug = field(slugs, id)?.initializer.text;
  for (const [lang, route, obj] of [
    ["it", "/blog/" + id, article],
    ["en", "/en/blog/" + slug, field(english, id)?.initializer],
  ]) {
    const page = pages.get(route);
    if (
      !obj ||
      !page ||
      field(obj, "seoDescription") ||
      !/^[a-z0-9-]+$/.test(id)
    )
      continue;
    const current = page.description;
    const reason = !current
      ? "missing"
      : descriptions.get(current) > 1
        ? "duplicate"
        : /(?:…|\.\.\.)$/.test(current)
          ? "truncated"
          : null;
    if (!reason) continue;
    const title = field(obj, "title");
    if (!title || !ts.isStringLiteral(title.initializer)) continue;
    const text =
      page.html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] ?? "";
    const excerpt = decode(
      text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " "),
    ).slice(0, 2400);
    const key = createHash("sha256")
      .update(route + "\n" + current)
      .digest("hex")
      .slice(0, 16);
    candidates.push({
      key,
      route,
      lang,
      reason,
      current,
      title: title.initializer.text,
      excerpt,
      file: obj.getSourceFile().fileName,
      offset: title.getStart(),
    });
  }
}
const {
  values: { apply, verify },
} = parseArgs({
  options: { apply: { type: "boolean" }, verify: { type: "boolean" } },
});
if (verify) {
  const { route, description } = readJSON("proposal.json");
  if (
    pages.get(route)?.description !== description ||
    descriptions.get(description) !== 1
  )
    throw Error("Description missing or duplicated in build");
} else if (apply) {
  const { key, route, description } = readJSON("proposal.json");
  const item = candidates.find((c) => c.key === key && c.route === route);
  if (!item) throw Error("Invalid proposal: candidate no longer matches audit");
  const issue = seoDescriptionIssue(description, item.current, descriptions);
  if (issue) throw Error("Invalid proposal: " + issue);
  const { file, offset } = item;
  const source = read(file);
  const indent = source.slice(source.lastIndexOf("\n", offset) + 1, offset);
  if (!/^ +$/.test(indent)) throw Error("Unexpected indentation");
  writeFileSync(
    file,
    source.slice(0, offset) +
      "seoDescription: " +
      JSON.stringify(description) +
      ",\n" +
      indent +
      source.slice(offset),
  );
} else {
  const report = {
    pages: pages.size,
    brokenLinks: [...broken],
    largeImages: Object.fromEntries(large),
    existingDescriptions: [...descriptions.keys()],
    candidates: candidates.map(({ file, offset, ...c }) => c),
  };
  writeFileSync("audit.json", JSON.stringify(report, null, 2));
  console.log(
    "Pagine:",
    pages.size,
    "Link da verificare:",
    broken.size,
    "Immagini >350 kB:",
    large.size,
    "Descrizioni candidate:",
    candidates.length,
  );
}
