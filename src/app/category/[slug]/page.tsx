import { notFound } from "next/navigation";
import { Metadata } from "next";
import { siteConfig, getCategory } from "@/lib/siteConfig";
import { getArticlesByCategory } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";
import { ArticleRow } from "@/components/ArticleCard";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return siteConfig.categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const url = `${siteConfig.baseUrl}/category/${category.slug}`;
  return {
    title: category.metaTitle,
    description: category.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: category.metaTitle, description: category.metaDescription },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const list = getArticlesByCategory(category.slug);
  const url = `${siteConfig.baseUrl}/category/${category.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.metaTitle,
    description: category.metaDescription,
    url,
    isPartOf: { "@id": `${siteConfig.baseUrl}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: list.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteConfig.baseUrl}/articles/${a.slug}`,
        name: a.headline,
      })),
    },
  };

  return (
    <div className="max-w-page mx-auto px-4 sm:px-6 pt-6">
      <SchemaJsonLd schema={schema} />
      <Breadcrumbs crumbs={[{ label: category.name, href: `/category/${category.slug}` }]} />

      <header className="mt-6 pb-6 border-b-2 border-ink max-w-[52rem]">
        <h1 className="font-serif text-[34px] sm:text-[42px] leading-tight font-bold">{category.name} guides</h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">{category.intro}</p>
        <p className="mt-3 text-sm text-muted">{list.length} guides</p>
      </header>

      <div className="max-w-[52rem]">
        {list.map((a) => (
          <ArticleRow key={a.slug} article={a} />
        ))}
      </div>
    </div>
  );
}
