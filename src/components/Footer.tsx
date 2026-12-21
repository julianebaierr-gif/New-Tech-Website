import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="mt-20 bg-[#1f1d1a] text-stone-300">
      <div className="max-w-page mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] text-sm">
        <div>
          <p className="font-serif text-2xl font-bold text-stone-100">
            TechOps<span className="text-[#e07a4f]">.</span>Wire
          </p>
          <p className="mt-3 max-w-sm leading-relaxed text-stone-400">
            Step-by-step answers to everyday computer jobs, with the exact menus, formulas and commands. Found a mistake?
            Write to{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="underline hover:text-white">
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </div>
        <div>
          <p className="font-semibold text-stone-100 mb-3">Topics</p>
          <ul className="space-y-2">
            {siteConfig.categories.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/category/${cat.slug}`} className="hover:text-white">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-stone-100 mb-3">The site</p>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-white">Editorial policy</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-page mx-auto px-4 sm:px-6 py-5 text-xs text-stone-500">
          © {siteConfig.foundedYear} {siteConfig.name}. Not affiliated with Microsoft, Apple, Google, Amazon or Canonical.
          Product names are trademarks of their owners.
        </p>
      </div>
    </footer>
  );
}
