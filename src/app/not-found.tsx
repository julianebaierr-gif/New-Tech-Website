import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <p className="text-sm font-semibold text-rust">404</p>
      <h1 className="mt-2 font-serif text-[34px] font-bold">Page not found</h1>
      <p className="mt-3 text-muted">
        The page you were looking for does not exist or has moved. Try one of these topics instead:
      </p>
      <ul className="mt-6 space-y-3">
        {siteConfig.categories.map((cat) => (
          <li key={cat.slug}>
            <Link href={`/category/${cat.slug}`} className="font-semibold text-rust hover:underline">
              {cat.name}
            </Link>
            <span className="text-muted"> - {cat.description}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/" className="text-rust underline">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
