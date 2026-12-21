import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <p className="text-sm font-semibold text-teal-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-3 text-gray-600">
        The page you were looking for does not exist or has moved. Try one of these topics instead:
      </p>
      <ul className="mt-6 space-y-3">
        {siteConfig.categories.map((cat) => (
          <li key={cat.slug}>
            <Link href={`/category/${cat.slug}`} className="font-semibold text-teal-700 hover:underline">
              {cat.name}
            </Link>
            <span className="text-gray-600"> - {cat.description}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/" className="text-teal-700 underline">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
