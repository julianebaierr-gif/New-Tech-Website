// Submit every URL in the live sitemap to IndexNow.
// Usage: node scripts/submit-indexing.js            (all sitemap URLs)
//        node scripts/submit-indexing.js <url> ...  (only these URLs)
//
// IndexNow engines share submissions with each other, so one accepted request reaches Bing too.
// Bing's own endpoint currently answers 403 for this key, so Yandex is tried first.
const config = require("../src/lib/indexnow-config.json");

const ENDPOINTS = ["https://yandex.com/indexnow", "https://api.indexnow.org/indexnow"];

async function sitemapUrls() {
  const res = await fetch(`https://${config.host}/sitemap.xml`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const args = process.argv.slice(2);
  const urlList = args.length ? args : await sitemapUrls();
  const bad = urlList.filter((u) => new URL(u).host !== config.host);
  if (bad.length) throw new Error(`URLs must be on ${config.host}: ${bad.join(", ")}`);

  const body = JSON.stringify({ host: config.host, key: config.key, keyLocation: config.keyLocation, urlList });
  for (const endpoint of ENDPOINTS) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
    });
    console.log(`${endpoint}: HTTP ${res.status} for ${urlList.length} URLs`);
    if (res.status === 200 || res.status === 202) return;
  }
  process.exitCode = 1;
}

main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
