import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { getSortedArticles, getArticlesByCategory } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.baseUrl },
};

export default function HomePage() {
  const latest = getSortedArticles().slice(0, 6);
  const latestSlugs = new Set(latest.map((a) => a.slug));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <section className="py-10 sm:py-14 border-b border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 max-w-3xl">
          How-to guides for Excel, Windows, Linux and the cloud
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl leading-relaxed">
          Plain-English answers to everyday computer jobs: the exact menu clicks, formulas and commands, what can go wrong,
          and how to fix it.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
          {siteConfig.categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="px-3 py-1.5 rounded-md border border-gray-300 text-sm text-gray-800 hover:border-teal-700 hover:text-teal-700"
            >
              {cat.name}
            </Link>
          ))}
        </nav>
      </section>

      <section className="py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Latest guides</h2>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {siteConfig.categories.map((cat) => {
        const list = getArticlesByCategory(cat.slug).filter((a) => !latestSlugs.has(a.slug));
        if (list.length === 0) return null;
        return (
          <section key={cat.slug} className="py-10 border-t border-gray-200">
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <h2 className="text-xl font-bold text-gray-900">{cat.name}</h2>
              <Link href={`/category/${cat.slug}`} className="text-sm text-teal-700 hover:underline shrink-0">
                All {cat.name} guides
              </Link>
            </div>
            <p className="text-gray-600 mb-6 max-w-3xl">{cat.description}</p>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {list.map((a) => (
                <li key={a.slug} className="border-b border-gray-100 pb-3">
                  <Link href={`/articles/${a.slug}`} className="font-semibold text-gray-900 hover:text-teal-700">
                    {a.headline}
                  </Link>
                  <p className="text-sm text-gray-600 mt-0.5 line-clamp-2">{a.excerpt}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
