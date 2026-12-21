"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { BrandLogo } from "@/components/BrandLogo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="bg-paper">
      <div className="max-w-page mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 pt-6 pb-4">
          <Link href="/" aria-label="TechOps Wire home" className="block">
            <BrandLogo />
            <span className="hidden sm:block mt-1.5 text-[13px] text-muted">
              Practical guides for Excel, Windows, Mac, Linux and the cloud
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden mb-0.5 text-sm font-medium text-ink border border-ink/20 rounded px-3 py-1.5"
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav
          className={`${open ? "block" : "hidden"} md:block border-t-2 border-ink border-b border-line`}
          aria-label="Main"
        >
          <ul className="md:flex md:items-center md:gap-7 py-1 md:py-0 text-[15px] font-medium">
            {siteConfig.categories.map((cat) => {
              const active = path?.startsWith(`/category/${cat.slug}`);
              return (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    onClick={() => setOpen(false)}
                    className={`block py-2.5 md:py-3 border-b-2 md:-mb-px ${
                      active ? "border-rust text-rust" : "border-transparent hover:text-rust"
                    }`}
                  >
                    {cat.name}
                  </Link>
                </li>
              );
            })}
            <li className="md:ml-auto">
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="block py-2.5 md:py-3 text-muted hover:text-rust"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
