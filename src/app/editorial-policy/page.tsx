import { Metadata } from "next";
import Link from "next/link";
import { WithSidebar } from "@/components/Sidebar";
import { siteConfig } from "@/lib/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "How TechOps Wire chooses topics, writes and checks its how-to guides, keeps them up to date and handles corrections.",
  alternates: { canonical: `${siteConfig.baseUrl}/editorial-policy` },
};

export default function EditorialPolicyPage() {
  return (
    <WithSidebar>
      <div className="bg-white border border-line p-5 sm:p-8">
      <Breadcrumbs crumbs={[{ label: "Editorial policy", href: "/editorial-policy" }]} />
      <h1 className="mt-6 mt-3 text-[30px] sm:text-[34px] leading-tight font-bold">Editorial policy</h1>

      <div className="article-content mt-6">
        <p className="lead">
          This page explains how guides on {siteConfig.name} are chosen, written, checked and corrected. It applies to every article on
          the site.
        </p>

        <h2 id="topics">Choosing topics</h2>
        <p>
          We write about tasks people actually need to get done in Excel and Google Sheets, Windows and macOS, Linux and the main cloud
          platforms, plus the AI and developer tools people use at work. We do not publish news, product reviews, or articles on subjects outside these areas.
        </p>

        <h2 id="accuracy">Accuracy</h2>
        <ul>
          <li>Instructions are based on the vendor&apos;s official documentation and the current version of the software.</li>
          <li>Limits, prices and dates (for example file size limits or end-of-support dates) are taken from the vendor and are dated
            or linked where they are likely to change.</li>
          <li>Where a feature only exists in some versions or editions, the guide says which ones.</li>
          <li>Commands and formulas are shown in full so readers can see exactly what they run.</li>
        </ul>

        <h2 id="safety">Safety first</h2>
        <p>
          Any step that deletes data, changes system settings or affects security includes a warning and, where possible, a way to back
          up or undo the change. We do not recommend shortcuts that weaken security, such as disabling protection or giving everyone full
          permissions.
        </p>

        <h2 id="updates">Updates</h2>
        <p>
          Software changes often. Every article shows the date it was first published and the date it was last updated. When we change
          a guide in a meaningful way, such as a new menu path or corrected figure, we update that date.
        </p>

        <h2 id="corrections">Corrections</h2>
        <p>
          If you find an error, email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> with the page address
          and what you saw. We check every report and fix confirmed mistakes as soon as possible.
        </p>

        <h2 id="independence">Independence and advertising</h2>
        <p>
          Companies cannot pay to appear in or influence our guides. If the site shows advertising, it is served separately from the
          article text and does not affect what we write. Product names are trademarks of their owners.
        </p>

        <p>
          Read more <Link href="/about">about TechOps Wire</Link> or <Link href="/contact">contact us</Link>.
        </p>
      </div>
    </div>
      </WithSidebar>
  );
}
