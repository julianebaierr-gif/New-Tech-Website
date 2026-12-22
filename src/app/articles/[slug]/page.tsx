import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { articles, getArticleBySlug, getArticlesByCategory, getSortedArticles } from "@/data/articles";
import { TableOfContents } from "@/components/TableOfContents";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";
import { ArticleCard } from "@/components/ArticleCard";
import { WithSidebar } from "@/components/Sidebar";
import { formatDate, displayImage } from "@/lib/format";
import { articleSources } from "@/data/sources";
import { LogoMark } from "@/components/BrandLogo";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const url = `${siteConfig.baseUrl}/articles/${article.slug}`;
  const image = `${siteConfig.baseUrl}${article.coverImage}`;

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.metaTitle,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.categoryName,
      images: [{ url: image, width: 1200, height: 630, alt: article.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.metaDescription,
      images: [image],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const url = `${siteConfig.baseUrl}/articles/${article.slug}`;
  const sources = articleSources[article.slug] ?? [];
  const related = getArticlesByCategory(article.categorySlug)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);
  const sorted = getSortedArticles();
  const idx = sorted.findIndex((a) => a.slug === article.slug);
  const newer = idx > 0 ? sorted[idx - 1] : null;
  const older = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.metaDescription,
    image: `${siteConfig.baseUrl}${article.coverImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: siteConfig.teamName, url: `${siteConfig.baseUrl}/about` },
    publisher: { "@id": `${siteConfig.baseUrl}/#organization` },
    mainEntityOfPage: url,
    articleSection: article.categoryName,
    inLanguage: "en",
  };

  return (
    <WithSidebar exclude={article.slug}>
      <SchemaJsonLd schema={schema} />
      <article className="bg-white border border-line p-5 sm:p-8">
        <Breadcrumbs
          crumbs={[
            { label: article.categoryName, href: `/category/${article.categorySlug}` },
            { label: article.headline, href: `/articles/${article.slug}` },
          ]}
        />
        <h1 className="mt-3 text-[28px] sm:text-[34px] leading-[1.25] font-bold">{article.title}</h1>
        <p className="mt-3 text-[13.5px] text-muted">
          Last Updated: <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time> by{" "}
          <Link href="/about" className="text-brand hover:underline">
            {siteConfig.teamName}
          </Link>{" "}
          | Published: <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> | {article.readingTimeMinutes} min read
        </p>

        <img
          src={displayImage(article.coverImage)}
          alt={article.coverAlt}
          width={1200}
          height={630}
          fetchPriority="high"
          className="mt-5 w-full h-auto"
        />

        <TableOfContents items={article.tableOfContents} />

        <div className="article-content" dangerouslySetInnerHTML={{ __html: article.contentHtml }} />

        <FaqAccordion faqs={article.faqs} />

        {sources.length > 0 && (
          <section className="mt-8">
            <h2 className="text-[20px] font-bold mb-3">Official documentation</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-[15px]">
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} className="text-brand hover:underline" target="_blank" rel="noopener">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 pt-4 border-t border-line text-[14px] text-muted">
          Posted in{" "}
          <Link href={`/category/${article.categorySlug}`} className="text-brand hover:underline">
            {article.categoryName}
          </Link>
        </p>

        <div className="mt-6 bg-[#f6f7f7] border border-line p-5 flex gap-4">
          <LogoMark size={56} />
          <div className="text-[14.5px]">
            <p className="font-bold text-ink">About {siteConfig.teamName}</p>
            <p className="mt-1 text-[#3c434a] leading-relaxed">
              We write practical guides for Excel, Windows, Mac, Linux and the cloud, and update them when menus or limits change.
              If something in this guide does not match your screen, email{" "}
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-brand hover:underline">
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </article>

      <nav className="mt-6 grid gap-4 sm:grid-cols-2 text-[14.5px]" aria-label="More posts">
        {older ? (
          <Link href={`/articles/${older.slug}`} className="bg-white border border-line p-4 hover:border-brand">
            <span className="block text-muted text-[13px]">« Previous Post</span>
            <span className="font-semibold text-ink">{older.headline}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link href={`/articles/${newer.slug}`} className="bg-white border border-line p-4 hover:border-brand sm:text-right">
            <span className="block text-muted text-[13px]">Next Post »</span>
            <span className="font-semibold text-ink">{newer.headline}</span>
          </Link>
        )}
      </nav>

      {related.length > 0 && (
        <section className="mt-6 bg-white border border-line p-5 sm:p-7">
          <h2 className="text-[20px] font-bold mb-4">Related Posts</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </WithSidebar>
  );
}
