// Export src/data/articles.ts to one folder per article for editing, and import it back.
//   node scripts/articles-io.js export <dir>   -> <dir>/<slug>/meta.json + body.html
//   node scripts/articles-io.js import <dir>   -> rewrites the articles array in src/data/articles.ts
// Article order in the array follows <dir>/_order.json.
const fs = require("fs");
const path = require("path");

const TS = path.join(__dirname, "..", "src", "data", "articles.ts");
const START = "export const articles: Article[] = ";
const END_MARK = "\nexport function getSortedArticles";

function split(src) {
  const i = src.indexOf(START);
  const j = src.indexOf(END_MARK);
  if (i < 0 || j < 0) throw new Error("articles.ts markers not found");
  return { head: src.slice(0, i + START.length), body: src.slice(i + START.length, j), tail: src.slice(j) };
}

const [, , cmd, dir] = process.argv;
if (!cmd || !dir) {
  console.error("usage: node scripts/articles-io.js export|import <dir>");
  process.exit(1);
}
const src = fs.readFileSync(TS, "utf8");
const parts = split(src);

if (cmd === "export") {
  const arr = JSON.parse(parts.body.trim().replace(/;$/, "").replace(/,(\s*[\]}])/g, "$1"));
  fs.mkdirSync(dir, { recursive: true });
  for (const a of arr) {
    const d = path.join(dir, a.slug);
    fs.mkdirSync(d, { recursive: true });
    const { contentHtml, ...meta } = a;
    fs.writeFileSync(path.join(d, "meta.json"), JSON.stringify(meta, null, 2) + "\n");
    fs.writeFileSync(path.join(d, "body.html"), contentHtml);
  }
  fs.writeFileSync(path.join(dir, "_order.json"), JSON.stringify(arr.map((a) => a.slug), null, 2) + "\n");
  console.log(`exported ${arr.length} articles to ${dir}`);
} else if (cmd === "import") {
  const order = JSON.parse(fs.readFileSync(path.join(dir, "_order.json"), "utf8"));
  const arr = order.map((slug) => {
    const d = path.join(dir, slug);
    const meta = JSON.parse(fs.readFileSync(path.join(d, "meta.json"), "utf8"));
    const contentHtml = fs.readFileSync(path.join(d, "body.html"), "utf8");
    return { ...meta, contentHtml };
  });
  fs.writeFileSync(TS, parts.head + JSON.stringify(arr, null, 2) + ";" + parts.tail);
  console.log(`imported ${arr.length} articles into src/data/articles.ts`);
} else {
  console.error("unknown command " + cmd);
  process.exit(1);
}
