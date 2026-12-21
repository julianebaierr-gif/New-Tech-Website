import Link from "next/link";
import { WithSidebar } from "@/components/Sidebar";
import { siteConfig } from "@/lib/siteConfig";

export default function NotFound() {
  return (
    <WithSidebar>
      <div className="bg-white border border-line p-5 sm:p-8">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-[30px] font-bold">Page not found</h1>
      <p className="mt-3 text-muted">
        The page you were looking for does not exist or has moved. Try one of these topics instead:
      </p>
      <ul className="mt-6 space-y-3">
        {siteConfig.categories.map((cat) => (
          <li key={cat.slug}>
            <Link href={`/category/${cat.slug}`} className="font-semibold text-brand hover:underline">
              {cat.name}
            </Link>
            <span className="text-muted"> - {cat.description}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/" className="text-brand underline">
          Go to the home page
        </Link>
      </p>
    </div>
      </WithSidebar>
  );
}
