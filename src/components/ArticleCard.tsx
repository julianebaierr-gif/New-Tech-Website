import Link from "next/link";
import type { Article } from "@/data/articles";
import { formatDate, displayImage } from "@/lib/format";
import { siteConfig } from "@/lib/siteConfig";

/** Blog index entry, styled like a classic WordPress archive post. */
export function PostExcerpt({ article, eager = false }: { article: Article; eager?: boolean }) {
  return (
    <article className="bg-white border border-line p-5 sm:p-7">
      <h2 className="text-[22px] sm:text-[26px] leading-snug font-bold">
        <Link href={`/articles/${article.slug}`} className="text-ink hover:text-brand">
          {article.headline}
        </Link>
      </h2>
      <p className="mt-2 text-[13.5px] text-muted">
        <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time> by {siteConfig.teamName} in{" "}
        <Link href={`/category/${article.categorySlug}`} className="text-brand hover:underline">
          {article.categoryName}
        </Link>
      </p>
      {/* Same target as the title link, so it is hidden from screen readers and the tab order. */}
      <Link href={`/articles/${article.slug}`} className="block mt-4" aria-hidden="true" tabIndex={-1}>
        <img
          src={displayImage(article.coverImage)}
          alt=""
          width={1200}
          height={630}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className="w-full h-auto"
        />
      </Link>
      <p className="mt-4 text-[15.5px] leading-relaxed text-[#3c434a]">{article.excerpt}</p>
      <p className="mt-4">
        <Link
          href={`/articles/${article.slug}`}
          className="inline-block bg-brand hover:bg-brand-dark text-white text-[14px] font-semibold px-4 py-2.5"
        >
          Read More<span className="sr-only">: {article.headline}</span> »
        </Link>
      </p>
    </article>
  );
}

/** Small card used for related posts. */
export function ArticleCard({ article }: { article: Article; showCategory?: boolean }) {
  return (
    <article>
      <Link href={`/articles/${article.slug}`} className="block" aria-hidden="true" tabIndex={-1}>
        <img
          src={displayImage(article.coverImage)}
          alt=""
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="w-full h-auto border border-line"
        />
      </Link>
      <h3 className="mt-2 text-[15px] leading-snug font-semibold">
        <Link href={`/articles/${article.slug}`} className="text-ink hover:text-brand">
          {article.headline}
        </Link>
      </h3>
    </article>
  );
}
