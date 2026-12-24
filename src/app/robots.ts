import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  if (siteConfig.isStaging) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: [`${siteConfig.baseUrl}/sitemap.xml`, `${siteConfig.baseUrl}/feed.xml`],
  };
}
