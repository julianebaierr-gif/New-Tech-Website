import Link from "next/link";
import type { Article } from "@/data/articles";
import { formatDate } from "@/lib/format";

function Kicker({ article }: { article: Article }) {
  return (
    <Link
      href={`/category/${article.categorySlug}`}
      className="text-[12px] font-semibold uppercase tracking-[0.08em] text-rust hover:text-rust-dark"
    >
      {article.categoryName}
    </Link>
  );
}

/** Image on top, used in grids. */
export function ArticleCard({ article, showCategory = true }: { article: Article; showCategory?: boolean }) {
  return (
    <article>
      <Link href={`/articles/${article.slug}`} className="block overflow-hidden rounded-sm border border-line bg-white">
        <img
          src={article.coverImage}
          alt=""
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[1200/630] object-cover"
        />
      </Link>
      <div className="mt-3">
        {showCategory && <Kicker article={article} />}
        <h3 className="mt-1 font-serif text-[20px] leading-snug font-semibold">
          <Link href={`/articles/${article.slug}`} className="hover:text-rust">
            {article.headline}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15px] text-muted leading-relaxed line-clamp-2">{article.excerpt}</p>
      </div>
    </article>
  );
}

/** Horizontal row with a small picture, used in lists. */
export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="grid grid-cols-[1fr_112px] sm:grid-cols-[200px_1fr] gap-4 sm:gap-6 py-6 border-b border-line">
      <Link
        href={`/articles/${article.slug}`}
        className="order-2 sm:order-1 block overflow-hidden rounded-sm border border-line bg-white self-start"
      >
        <img
          src={article.coverImage}
          alt=""
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[1200/630] object-cover"
        />
      </Link>
      <div className="order-1 sm:order-2 min-w-0">
        <Kicker article={article} />
        <h3 className="mt-1 font-serif text-[19px] sm:text-[22px] leading-snug font-semibold">
          <Link href={`/articles/${article.slug}`} className="hover:text-rust">
            {article.headline}
          </Link>
        </h3>
        <p className="hidden sm:block mt-1.5 text-[15px] text-muted leading-relaxed line-clamp-2">{article.excerpt}</p>
        <p className="mt-2 text-[13px] text-muted">
          Updated {formatDate(article.updatedAt)} · {article.readingTimeMinutes} min read
        </p>
      </div>
    </article>
  );
}
