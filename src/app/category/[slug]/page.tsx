import { notFound } from "next/navigation";
import { Metadata } from "next";
import { siteConfig, getCategory } from "@/lib/siteConfig";
import { getArticlesByCategory } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";
import { ArticleCard } from "@/components/ArticleCard";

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <SchemaJsonLd schema={schema} />
      <Breadcrumbs crumbs={[{ label: category.name, href: `/category/${category.slug}` }]} />

      <header className="mt-6 pb-8 border-b border-gray-200 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">{category.name} guides</h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">{category.intro}</p>
        <p className="mt-3 text-sm text-gray-500">{list.length} guides</p>
      </header>

      <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <ArticleCard key={a.slug} article={a} showCategory={false} />
        ))}
      </div>
    </div>
  );
}
