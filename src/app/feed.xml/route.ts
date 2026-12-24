import { getSortedArticles } from "@/data/articles";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-static";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// RSS 2.0 feed of every guide, newest first.
export function GET() {
  const base = siteConfig.baseUrl;
  const articles = getSortedArticles();
  const latest = articles.reduce(
    (m, a) => Math.max(m, new Date(a.updatedAt || a.publishedAt).getTime()),
    0
  );
  const items = articles
    .map((a) => {
      const url = `${base}/articles/${a.slug}`;
      const img = a.coverImage.startsWith("http") ? a.coverImage : `${base}${a.coverImage}`;
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <category>${esc(a.categoryName)}</category>
      <description>${esc(a.metaDescription || a.excerpt)}</description>
      <enclosure url="${esc(img)}" type="image/png" length="0" />
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteConfig.name)}</title>
    <link>${base}/</link>
    <description>${esc(siteConfig.description)}</description>
    <language>en-us</language>
    <managingEditor>${siteConfig.contactEmail} (${esc(siteConfig.teamName)})</managingEditor>
    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
