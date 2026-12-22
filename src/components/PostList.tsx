import Link from "next/link";
import { getSortedArticles } from "@/data/articles";
import { PostExcerpt } from "@/components/ArticleCard";

export const PER_PAGE = 8;

export function pageCount() {
  return Math.ceil(getSortedArticles().length / PER_PAGE);
}

export function PostList({ page }: { page: number }) {
  const all = getSortedArticles();
  const posts = all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const total = pageCount();
  const href = (n: number) => (n === 1 ? "/" : `/page/${n}`);

  return (
    <>
      <div className="space-y-6">
        {posts.map((a, i) => (
          <PostExcerpt key={a.slug} article={a} eager={i === 0} />
        ))}
      </div>
      {total > 1 && (
        <nav aria-label="Posts pagination" className="mt-8 flex flex-wrap items-center gap-2 text-[14.5px] font-semibold">
          {page > 1 && (
            <Link href={href(page - 1)} className="bg-white border border-line px-3.5 py-2 text-ink hover:text-brand">
              « Previous
            </Link>
          )}
          {Array.from({ length: total }, (_, i) => i + 1).map((n) =>
            n === page ? (
              <span key={n} aria-current="page" className="bg-brand text-white px-3.5 py-2">
                {n}
              </span>
            ) : (
              <Link key={n} href={href(n)} className="bg-white border border-line px-3.5 py-2 text-ink hover:text-brand">
                {n}
              </Link>
            )
          )}
          {page < total && (
            <Link href={href(page + 1)} className="bg-white border border-line px-3.5 py-2 text-ink hover:text-brand">
              Next »
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
