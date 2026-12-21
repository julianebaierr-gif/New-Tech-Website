import Link from "next/link";
import { SchemaJsonLd } from "./SchemaJsonLd";
import { siteConfig } from "@/lib/siteConfig";

export interface BreadcrumbCrumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ crumbs }: { crumbs: BreadcrumbCrumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.baseUrl },
      ...crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: c.label,
        item: `${siteConfig.baseUrl}${c.href}`,
      })),
    ],
  };

  return (
    <>
      <SchemaJsonLd schema={schema} />
      <nav aria-label="Breadcrumb" className="text-[13.5px] text-muted">
        <Link href="/" className="text-brand hover:underline">
          Home
        </Link>
        {crumbs.map((c, i) => (
          <span key={c.href}>
            <span aria-hidden="true"> » </span>
            {i === crumbs.length - 1 ? (
              <span aria-current="page">{c.label}</span>
            ) : (
              <Link href={c.href} className="text-brand hover:underline">
                {c.label}
              </Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
