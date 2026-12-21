import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { getSortedArticles, getArticlesByCategory } from "@/data/articles";

// Dates come from the content itself, never from build time.
const SITE_UPDATED = "2026-12-21";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.baseUrl;
  const articles = getSortedArticles();
  const latest = articles.reduce((max, a) => (a.updatedAt > max ? a.updatedAt : max), SITE_UPDATED);

  const pages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: latest },
    ...["about", "editorial-policy", "contact", "privacy", "terms"].map((p) => ({
      url: `${base}/${p}`,
      lastModified: SITE_UPDATED,
    })),
    ...siteConfig.categories.map((c) => {
      const list = getArticlesByCategory(c.slug);
      const updated = list.reduce((max, a) => (a.updatedAt > max ? a.updatedAt : max), SITE_UPDATED);
      return { url: `${base}/category/${c.slug}`, lastModified: updated };
    }),
    ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: a.updatedAt })),
  ];
  return pages;
}
