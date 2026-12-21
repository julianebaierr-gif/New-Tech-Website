import { TocItem } from "@/data/articles";

// Styled like the common "Table of Contents" box on WordPress blogs.
export function TableOfContents({ items }: { items: TocItem[] }) {
  if (!items || items.length < 3) return null;

  return (
    <details className="my-6 inline-block min-w-[280px] max-w-full bg-[#f9f9f9] border border-[#aaaaaa] px-4 py-3 text-[14.5px]" open>
      <summary className="cursor-pointer select-none font-bold text-ink">Table of Contents</summary>
      <ol className="mt-2 space-y-1 list-decimal pl-5">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-brand hover:underline">
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
