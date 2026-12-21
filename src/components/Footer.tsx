import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="mt-10 bg-[#23282d] text-[#c3c4c7] text-[14px]">
      <div className="max-w-site mx-auto px-4 sm:px-5 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p>
          Copyright © {siteConfig.foundedYear} {siteConfig.name}. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li><Link href="/about" className="hover:text-white">About</Link></li>
          <li><Link href="/editorial-policy" className="hover:text-white">Editorial Policy</Link></li>
          <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
          <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
        </ul>
      </div>
    </footer>
  );
}
