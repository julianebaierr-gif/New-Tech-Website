import { TocItem } from "@/data/articles";

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (!items || items.length < 3) return null;

  return (
    <details className="my-8 rounded-md border border-gray-200 bg-gray-50 px-4 py-3">
      <summary className="cursor-pointer select-none font-semibold text-gray-900 text-sm">In this guide</summary>
      <ol className="mt-3 space-y-1.5 text-sm list-decimal pl-5 text-gray-700">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="hover:text-teal-700 hover:underline">
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
