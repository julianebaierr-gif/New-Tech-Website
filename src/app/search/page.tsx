import type { Metadata } from "next";
import { Suspense } from "react";
import { getSortedArticles } from "@/data/articles";
import { WithSidebar } from "@/components/Sidebar";
import { SearchResults } from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const index = getSortedArticles().map((a) => ({
    slug: a.slug,
    title: a.headline,
    excerpt: a.excerpt,
    category: a.categoryName,
    text: `${a.title} ${a.excerpt} ${a.primaryKeyword} ${a.categoryName}`.toLowerCase(),
  }));

  return (
    <WithSidebar>
      <div className="bg-white border border-line p-5 sm:p-7">
        <h1 className="text-[26px] font-bold">Search</h1>
        <Suspense fallback={null}>
          <SearchResults index={index} />
        </Suspense>
      </div>
    </WithSidebar>
  );
}
