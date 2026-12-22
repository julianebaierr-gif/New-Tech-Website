import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { WithSidebar } from "@/components/Sidebar";
import { PostList, pageCount } from "@/components/PostList";

interface Props {
  params: Promise<{ n: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: pageCount() - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params;
  return {
    title: `Latest Guides - Page ${n}`,
    description: `Page ${n} of the latest TechOps Wire guides: step-by-step Excel, Google Sheets, Windows, Linux and cloud tutorials, newest first.`,
    alternates: { canonical: `${siteConfig.baseUrl}/page/${n}` },
  };
}

export default async function BlogPage({ params }: Props) {
  const { n } = await params;
  const page = Number(n);
  if (!Number.isInteger(page) || page < 2 || page > pageCount()) notFound();
  return (
    <WithSidebar>
      <h1 className="text-[15px] text-muted mb-4">Latest guides: page {page}</h1>
      <PostList page={page} />
    </WithSidebar>
  );
}
