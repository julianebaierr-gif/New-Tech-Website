"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { BrandLogo } from "@/components/BrandLogo";

const LINKS = [
  { href: "/", label: "Home" },
  ...siteConfig.categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="bg-white border-b border-line">
      <div className="max-w-site mx-auto px-4 sm:px-5 flex items-center justify-between gap-6 py-4">
        <Link href="/" aria-label="TechOps Wire home">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1 text-[14.5px] font-semibold">
            {LINKS.map((l) => {
              const active = l.href === "/" ? path === "/" : path?.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`block px-3 py-2 rounded hover:text-brand ${active ? "text-brand" : "text-ink"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/search" aria-label="Search" className="block px-3 py-2 text-ink hover:text-brand">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                </svg>
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 -mr-2 text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-line bg-white" aria-label="Mobile">
          <ul className="max-w-site mx-auto px-4 py-2 text-[15px] font-semibold">
            {[...LINKS, { href: "/search", label: "Search" }].map((l) => (
              <li key={l.href} className="border-b border-line last:border-0">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
