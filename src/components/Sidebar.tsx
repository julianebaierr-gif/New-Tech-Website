import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { articles, getSortedArticles } from "@/data/articles";

function Widget({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-line p-5">
      <h2 className="text-[15px] font-bold uppercase tracking-wide text-ink pb-2 mb-3 border-b-2 border-brand inline-block">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Sidebar({ exclude }: { exclude?: string }) {
  const recent = getSortedArticles()
    .filter((a) => a.slug !== exclude)
    .slice(0, 6);

  return (
    <aside className="space-y-6 text-[14.5px]">
      <Widget title="Search">
        <form action="/search" method="get" role="search" className="flex">
          <label htmlFor="sidebar-search" className="sr-only">
            Search this site
          </label>
          <input
            id="sidebar-search"
            type="search"
            name="q"
            placeholder="Search guides…"
            className="flex-1 min-w-0 border border-[#ccd0d4] px-3 py-2 text-[14px] focus:outline-none focus:border-brand"
          />
          <button type="submit" className="bg-brand hover:bg-brand-dark text-white px-4 text-[14px] font-semibold">
            Search
          </button>
        </form>
      </Widget>

      <Widget title="Recent Posts">
        <ul className="space-y-2.5">
          {recent.map((a) => (
            <li key={a.slug} className="leading-snug">
              <Link href={`/articles/${a.slug}`} className="text-ink hover:text-brand">
                {a.headline}
              </Link>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="Categories">
        <ul className="space-y-2">
          {siteConfig.categories.map((c) => (
            <li key={c.slug} className="flex justify-between gap-3">
              <Link href={`/category/${c.slug}`} className="text-ink hover:text-brand">
                {c.name}
              </Link>
              <span className="text-muted">({articles.filter((a) => a.categorySlug === c.slug).length})</span>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="About This Site">
        <p className="text-muted leading-relaxed">
          Step-by-step guides for Excel, Google Sheets, Windows, Mac, Linux and the cloud, written in plain English. Spotted a mistake?{" "}
          <Link href="/contact" className="text-brand hover:underline">
            Let us know
          </Link>
          .
        </p>
      </Widget>
    </aside>
  );
}

export function WithSidebar({ children, exclude }: { children: React.ReactNode; exclude?: string }) {
  return (
    <div className="max-w-site mx-auto px-4 sm:px-5 py-6 sm:py-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
      <div className="min-w-0">{children}</div>
      <Sidebar exclude={exclude} />
    </div>
  );
}
