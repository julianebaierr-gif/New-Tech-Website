import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { getSortedArticles, getArticleBySlug, articles } from "@/data/articles";
import { ArticleCard, ArticleRow } from "@/components/ArticleCard";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.baseUrl },
};

// Guides readers ask for most often; shown in the "Start here" box.
const START_HERE = [
  "excel-drop-down-list",
  "how-to-remove-duplicates-in-excel",
  "how-to-use-xlookup",
  "windows-server-2019-end-of-life",
  "how-to-factory-reset-hp-laptop",
  "how-to-screenshot-on-dell",
];

export default function HomePage() {
  const sorted = getSortedArticles();
  const lead = sorted[0];
  const second = sorted.slice(1, 4);
  const rest = sorted.slice(4, 16);
  const startHere = START_HERE.map((s) => getArticleBySlug(s)).filter(Boolean);

  return (
    <div className="max-w-page mx-auto px-4 sm:px-6">
      <h1 className="sr-only">TechOps Wire: how-to guides for Excel, Windows, Mac, Linux and the cloud</h1>

      {/* Lead story */}
      <section className="pt-8 pb-10 border-b border-line grid gap-6 md:grid-cols-[1.35fr_1fr] md:items-center">
        <Link href={`/articles/${lead.slug}`} className="block overflow-hidden rounded-sm border border-line bg-white">
          <img
            src={lead.coverImage}
            alt=""
            width={1200}
            height={630}
            fetchPriority="high"
            className="w-full aspect-[1200/630] object-cover"
          />
        </Link>
        <div>
          <Link
            href={`/category/${lead.categorySlug}`}
            className="text-[12px] font-semibold uppercase tracking-[0.08em] text-rust"
          >
            {lead.categoryName}
          </Link>
          <h2 className="mt-2 font-serif text-[30px] sm:text-[38px] leading-[1.15] font-bold">
            <Link href={`/articles/${lead.slug}`} className="hover:text-rust">
              {lead.headline}
            </Link>
          </h2>
          <p className="mt-3 text-[17px] text-muted leading-relaxed">{lead.excerpt}</p>
          <p className="mt-3 text-[13px] text-muted">{lead.readingTimeMinutes} min read</p>
        </div>
      </section>

      {/* Three more */}
      <section className="py-10 border-b border-line grid gap-8 sm:grid-cols-3">
        {second.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </section>

      {/* Latest list + sidebar */}
      <div className="py-10 grid gap-12 lg:grid-cols-[1fr_300px]">
        <section>
          <h2 className="font-serif text-2xl font-bold pb-2 border-b-2 border-ink">Latest guides</h2>
          {rest.map((a) => (
            <ArticleRow key={a.slug} article={a} />
          ))}
          <p className="mt-6 text-[15px]">
            Browse every guide by topic:{" "}
            {siteConfig.categories.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/category/${c.slug}`} className="text-rust underline underline-offset-2 hover:text-rust-dark">
                  {c.name}
                </Link>
                {i < siteConfig.categories.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </section>

        <aside className="space-y-10">
          <section className="bg-white border border-line rounded-sm p-5">
            <h2 className="font-serif text-xl font-bold">Start here</h2>
            <p className="mt-1 text-sm text-muted">The guides people search for most.</p>
            <ol className="mt-4 space-y-3">
              {startHere.map((a, i) => (
                <li key={a!.slug} className="grid grid-cols-[1.5rem_1fr] gap-2">
                  <span className="font-serif text-lg font-bold text-rust leading-snug">{i + 1}</span>
                  <Link href={`/articles/${a!.slug}`} className="text-[15px] font-medium leading-snug hover:text-rust">
                    {a!.headline}
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold pb-2 border-b-2 border-ink">Topics</h2>
            <ul>
              {siteConfig.categories.map((c) => (
                <li key={c.slug} className="py-3 border-b border-line">
                  <Link href={`/category/${c.slug}`} className="font-semibold hover:text-rust">
                    {c.name}
                  </Link>
                  <span className="text-sm text-muted"> · {articles.filter((a) => a.categorySlug === c.slug).length} guides</span>
                  <p className="text-sm text-muted mt-0.5">{c.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
