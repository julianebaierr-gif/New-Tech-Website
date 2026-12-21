"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { BrandLogo } from "@/components/BrandLogo";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link href="/" aria-label="TechOps Wire home">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm text-gray-700" aria-label="Main">
            {siteConfig.categories.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`} className="hover:text-teal-700">
                {cat.name}
              </Link>
            ))}
            <Link href="/about" className="hover:text-teal-700">
              About
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 -mr-2 text-gray-700"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-gray-200 px-4 py-3 text-[15px]" aria-label="Mobile">
          {siteConfig.categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-800"
            >
              {cat.name}
            </Link>
          ))}
          <Link href="/about" onClick={() => setOpen(false)} className="block py-2 text-gray-800">
            About
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block py-2 text-gray-800">
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
