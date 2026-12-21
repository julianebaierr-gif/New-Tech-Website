"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Entry {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  text: string;
}

export function SearchResults({ index }: { index: Entry[] }) {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length ? index.filter((e) => words.every((w) => e.text.includes(w))) : [];

  return (
    <div className="mt-4">
      <form
        role="search"
        className="flex"
        onSubmit={(e) => {
          e.preventDefault();
          window.history.replaceState(null, "", q ? `/search?q=${encodeURIComponent(q)}` : "/search");
        }}
      >
        <label htmlFor="q" className="sr-only">
          Search
        </label>
        <input
          id="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="For example: drop-down list, chmod, Task Manager"
          className="flex-1 min-w-0 border border-[#ccd0d4] px-3 py-2.5 focus:outline-none focus:border-brand"
          autoFocus
        />
        <button type="submit" className="bg-brand hover:bg-brand-dark text-white px-5 font-semibold">
          Search
        </button>
      </form>

      {words.length > 0 && (
        <p className="mt-5 text-[14px] text-muted">
          {results.length} {results.length === 1 ? "result" : "results"} for “{q}”
        </p>
      )}
      <ul className="mt-3 divide-y divide-line">
        {results.map((r) => (
          <li key={r.slug} className="py-4">
            <Link href={`/articles/${r.slug}`} className="text-[18px] font-bold text-ink hover:text-brand">
              {r.title}
            </Link>
            <p className="text-[13px] text-muted mt-0.5">{r.category}</p>
            <p className="text-[15px] text-[#3c434a] mt-1">{r.excerpt}</p>
          </li>
        ))}
      </ul>
      {words.length > 0 && results.length === 0 && (
        <p className="mt-2 text-[15px]">Nothing matched. Try a shorter search, or browse the categories in the sidebar.</p>
      )}
    </div>
  );
}
