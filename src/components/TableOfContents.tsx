import { TocItem } from "@/data/articles";

export function TableOfContents({ items, variant }: { items: TocItem[]; variant: "inline" | "sidebar" }) {
  if (!items || items.length < 3) return null;

  const list = (
    <ol className="space-y-2 text-[14px] leading-snug">
      {items.map((item, i) => (
        <li key={item.id} className="grid grid-cols-[1.4rem_1fr]">
          <span className="text-muted tabular-nums">{i + 1}.</span>
          <a href={`#${item.id}`} className="hover:text-rust">
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === "sidebar") {
    return (
      <nav aria-label="In this guide" className="border-t-2 border-ink pt-3">
        <p className="font-serif text-lg font-bold mb-3">In this guide</p>
        {list}
      </nav>
    );
  }

  return (
    <details className="mt-6 bg-white border border-line rounded-sm px-4 py-3">
      <summary className="cursor-pointer select-none font-semibold text-[15px]">In this guide</summary>
      <div className="mt-3">{list}</div>
    </details>
  );
}
