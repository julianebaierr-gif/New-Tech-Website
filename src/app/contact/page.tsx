import { Metadata } from "next";
import Link from "next/link";
import { WithSidebar } from "@/components/Sidebar";
import { siteConfig } from "@/lib/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact TechOps Wire to report a mistake in a guide, suggest a topic or ask a question about the site.",
  alternates: { canonical: `${siteConfig.baseUrl}/contact` },
};

export default function ContactPage() {
  return (
    <WithSidebar>
      <div className="bg-white border border-line p-5 sm:p-8">
      <Breadcrumbs crumbs={[{ label: "Contact", href: "/contact" }]} />
      <h1 className="mt-6 mt-3 text-[30px] sm:text-[34px] leading-tight font-bold">Contact</h1>

      <div className="article-content mt-6">
        <p className="lead">
          The easiest way to reach us is by email:{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </p>

        <h2 id="what-to-write">What to write about</h2>
        <ul>
          <li>
            <strong>A mistake in a guide:</strong> include the page address, the step, and what you saw instead (a screenshot helps).
            Mention your version of Windows, macOS, Excel or Linux if you know it.
          </li>
          <li>
            <strong>A topic request:</strong> tell us the task you are trying to do. We cannot promise to cover every request, but they
            help us decide what to write next.
          </li>
          <li>
            <strong>Anything else about the site:</strong> including privacy questions about our <Link href="/privacy">privacy policy</Link>.
          </li>
        </ul>

        <h2 id="what-we-cannot-do">What we cannot help with</h2>
        <p>
          We are not a support service and cannot connect to your computer, recover lost files or troubleshoot individual systems by
          email. For problems with a specific product, the vendor&apos;s own support (Microsoft, Apple, Google, AWS or your PC maker) is
          the best place to go.
        </p>
        <p>We usually reply within a few working days.</p>
      </div>
    </div>
      </WithSidebar>
  );
}
