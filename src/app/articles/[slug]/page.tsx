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
    author: {
      "@type": "Organization",
      name: siteConfig.teamName,
      url: `${siteConfig.baseUrl}/about`,
    },
    publisher: { "@id": `${siteConfig.baseUrl}/#organization` },
    mainEntityOfPage: url,
    articleSection: article.categoryName,
    inLanguage: "en",
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <SchemaJsonLd schema={schema} />
      <Breadcrumbs
        crumbs={[
          { label: article.categoryName, href: `/category/${article.categorySlug}` },
          { label: article.headline, href: `/articles/${article.slug}` },
        ]}
      />

      <header className="mt-6">
        <Link href={`/category/${article.categorySlug}`} className="text-sm font-semibold text-teal-700 hover:underline">
          {article.categoryName}
        </Link>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-gray-900">{article.title}</h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">{article.excerpt}</p>
        <p className="mt-4 text-sm text-gray-500">
          By{" "}
          <Link href="/about" className="text-gray-700 hover:text-teal-700">
            {siteConfig.teamName}
          </Link>{" "}
          · Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> · Updated{" "}
          <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time> · {article.readingTimeMinutes} min read
        </p>
      </header>

      <img
        src={article.coverImage}
        alt={article.coverAlt}
        width={1200}
        height={630}
        fetchPriority="high"
        className="mt-6 w-full rounded-md border border-gray-200"
      />

      <TableOfContents items={article.tableOfContents} />

      <article className="article-content" dangerouslySetInnerHTML={{ __html: article.contentHtml }} />

      <FaqAccordion faqs={article.faqs} />

      <p className="mt-10 text-sm text-gray-600 border-t border-gray-200 pt-6">
        Spotted a mistake or a step that no longer matches your screen? Email{" "}
        <a href={`mailto:${siteConfig.contactEmail}`} className="text-teal-700 underline">
          {siteConfig.contactEmail}
        </a>{" "}
        and we will check and update the guide. See our <Link href="/editorial-policy" className="text-teal-700 underline">editorial policy</Link>.
      </p>

      {related.length > 0 && (
        <section className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">More {article.categoryName} guides</h2>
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
