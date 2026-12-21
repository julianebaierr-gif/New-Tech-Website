import { Metadata } from "next";
import Link from "next/link";
import { WithSidebar } from "@/components/Sidebar";
import { siteConfig } from "@/lib/siteConfig";
import { articles } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About TechOps Wire",
  description:
    "TechOps Wire is a small independent site publishing practical how-to guides for Excel, Windows, Linux and cloud tasks. Who runs it, what we cover and how guides are written.",
  alternates: { canonical: `${siteConfig.baseUrl}/about` },
};

export default function AboutPage() {
  const counts = siteConfig.categories.map((c) => ({
    ...c,
    count: articles.filter((a) => a.categorySlug === c.slug).length,
  }));

  return (
    <WithSidebar>
      <div className="bg-white border border-line p-5 sm:p-8">
      <Breadcrumbs crumbs={[{ label: "About", href: "/about" }]} />
      <h1 className="mt-6 mt-3 text-[30px] sm:text-[34px] leading-tight font-bold">About TechOps Wire</h1>

      <div className="article-content mt-6">
        <p className="lead">
          TechOps Wire is a small, independent website with step-by-step guides for everyday computer work: spreadsheets, Windows and
          Mac, Linux servers and the cloud. It started in {siteConfig.foundedYear} and is run by the {siteConfig.teamName}.
        </p>

        <h2 id="why">Why the site exists</h2>
        <p>
          Searching for how to do something simple in Excel or Windows often leads to long pages that bury the answer, skip the
          step where things usually go wrong, or give advice that is risky, such as running <code>chmod 777</code> on a server or
          deleting rows without a backup. We try to do the opposite: put the answer first, show the exact menu path, formula or
          command, and explain what to check before you change anything.
        </p>

        <h2 id="what-we-cover">What we cover</h2>
        <ul>
          {counts.map((c) => (
            <li key={c.slug}>
              <Link href={`/category/${c.slug}`}>{c.name}</Link> ({c.count} guides): {c.description}
            </li>
          ))}
        </ul>

        <h2 id="how-guides-are-written">How guides are written</h2>
        <ul>
          <li>Steps are based on the software vendor&apos;s own documentation and current versions of the software.</li>
          <li>Each guide says which versions a feature needs, for example that XLOOKUP is not available in Excel 2019.</li>
          <li>Where a step deletes data or changes system settings, the guide says so and shows how to back up first.</li>
          <li>Guides are reviewed and updated when menus, limits or dates change. Every article shows when it was last updated.</li>
        </ul>
        <p>
          In December 2026 we reviewed every guide on the site. Several articles that were off-topic or did not meet this standard were
          removed, and many others were rewritten and corrected.
        </p>

        <h2 id="independence">Independence</h2>
        <p>
          TechOps Wire is not affiliated with Microsoft, Apple, Google, Amazon, Canonical or any other company mentioned on the site,
          and no company pays to be included in a guide. If the site ever carries advertising or affiliate links, they will be
          clearly labelled and kept separate from the guides themselves.
        </p>

        <h2 id="contact">Corrections and contact</h2>
        <p>
          If a step does not work for you, or something is out of date, please tell us at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. We read every message and correct mistakes.
          More details are in our <Link href="/editorial-policy">editorial policy</Link>.
        </p>
      </div>
    </div>
      </WithSidebar>
  );
}
