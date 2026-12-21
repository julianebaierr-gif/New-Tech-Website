import { notFound } from "next/navigation";
import { Metadata } from "next";
import { siteConfig, getCategory } from "@/lib/siteConfig";
import { getArticlesByCategory } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";
import { PostExcerpt } from "@/components/ArticleCard";
import { WithSidebar } from "@/components/Sidebar";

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
    <WithSidebar>
      <SchemaJsonLd schema={schema} />
      <header className="bg-white border border-line p-5 sm:p-7 mb-6">
        <Breadcrumbs crumbs={[{ label: category.name, href: `/category/${category.slug}` }]} />
        <h1 className="mt-3 text-[28px] sm:text-[32px] font-bold">Category: {category.name}</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#3c434a]">{category.intro}</p>
      </header>
      <div className="space-y-6">
        {list.map((a) => (
          <PostExcerpt key={a.slug} article={a} />
        ))}
      </div>
    </WithSidebar>
  );
}
