import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { articles, getArticleBySlug, getArticlesByCategory } from "@/data/articles";
import { TableOfContents } from "@/components/TableOfContents";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";
import { ArticleCard } from "@/components/ArticleCard";
import { formatDate } from "@/lib/format";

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
  const related = getArticlesByCategory(article.categorySlug)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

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
    <div className="max-w-page mx-auto px-4 sm:px-6 pt-6">
      <SchemaJsonLd schema={schema} />
      <Breadcrumbs
        crumbs={[
          { label: article.categoryName, href: `/category/${article.categorySlug}` },
          { label: article.headline, href: `/articles/${article.slug}` },
        ]}
      />

      <header className="mt-6 max-w-[52rem]">
        <Link
          href={`/category/${article.categorySlug}`}
          className="text-[12px] font-semibold uppercase tracking-[0.08em] text-rust hover:text-rust-dark"
        >
          {article.categoryName}
        </Link>
        <h1 className="mt-2 font-serif text-[32px] sm:text-[44px] leading-[1.12] font-bold tracking-tight">{article.title}</h1>
        <p className="mt-4 text-[19px] text-muted leading-relaxed">{article.excerpt}</p>
        <div className="mt-5 py-3 border-y border-line text-[14px] text-muted flex flex-wrap gap-x-5 gap-y-1">
          <span>
            By{" "}
            <Link href="/about" className="font-semibold text-ink hover:text-rust">
              {siteConfig.teamName}
            </Link>
          </span>
          <span>
            Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </span>
          <span>
            Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
          </span>
          <span>{article.readingTimeMinutes} min read</span>
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-16">
        <div className="min-w-0">
          <figure className="overflow-hidden rounded-sm border border-line bg-white">
            <img
              src={article.coverImage}
              alt={article.coverAlt}
              width={1200}
              height={630}
              fetchPriority="high"
              className="w-full"
            />
          </figure>

          <div className="lg:hidden">
            <TableOfContents items={article.tableOfContents} variant="inline" />
          </div>

          <article className="article-content mt-8" dangerouslySetInnerHTML={{ __html: article.contentHtml }} />

          <FaqAccordion faqs={article.faqs} />

          <aside className="mt-12 bg-white border border-line rounded-sm p-5 text-[15px] text-muted">
            <p className="font-semibold text-ink">Something not matching your screen?</p>
            <p className="mt-1">
              Menus change between versions. Email{" "}
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-rust underline underline-offset-2">
                {siteConfig.contactEmail}
              </a>{" "}
              with your version and what you see, and we will check and update this guide. How we work:{" "}
              <Link href="/editorial-policy" className="text-rust underline underline-offset-2">
                editorial policy
              </Link>
              .
            </p>
          </aside>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-6">
            <TableOfContents items={article.tableOfContents} variant="sidebar" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 pt-6 border-t-2 border-ink">
          <h2 className="font-serif text-2xl font-bold mb-6">More {article.categoryName} guides</h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} showCategory={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
