import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-3 text-sm">
        <div className="space-y-2">
          <p className="font-bold text-gray-900">{siteConfig.name}</p>
          <p className="text-gray-600 leading-relaxed">{siteConfig.description}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900 mb-2">Topics</p>
          <ul className="space-y-1.5 text-gray-700">
            {siteConfig.categories.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/category/${cat.slug}`} className="hover:text-teal-700">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gray-900 mb-2">Site</p>
          <ul className="space-y-1.5 text-gray-700">
            <li><Link href="/about" className="hover:text-teal-700">About</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-teal-700">Editorial policy</Link></li>
            <li><Link href="/contact" className="hover:text-teal-700">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-teal-700">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-teal-700">Terms of use</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200">
        <p className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-xs text-gray-500">
          © {siteConfig.foundedYear} {siteConfig.name}. Product names are trademarks of their owners; this site is not affiliated with Microsoft, Apple, Google, Amazon or Canonical.
        </p>
      </div>
    </footer>
  );
}
