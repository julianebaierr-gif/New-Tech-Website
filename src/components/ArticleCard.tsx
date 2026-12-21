import Link from "next/link";
import type { Article } from "@/data/articles";

export function ArticleCard({ article, showCategory = true }: { article: Article; showCategory?: boolean }) {
  return (
    <article className="group">
      <Link href={`/articles/${article.slug}`} className="block">
        <img
          src={article.coverImage}
          alt=""
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[1200/630] object-cover rounded-md border border-gray-200"
        />
      </Link>
      <div className="mt-3 space-y-1.5">
        {showCategory && (
          <Link href={`/category/${article.categorySlug}`} className="text-xs font-semibold text-teal-700 hover:underline">
            {article.categoryName}
          </Link>
        )}
        <h3 className="text-[17px] font-bold leading-snug text-gray-900">
          <Link href={`/articles/${article.slug}`} className="group-hover:text-teal-700">
            {article.headline}
          </Link>
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{article.excerpt}</p>
        <p className="text-xs text-gray-500">
          {article.readingTimeMinutes} min read
        </p>
      </div>
    </article>
  );
}
