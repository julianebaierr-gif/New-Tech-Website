import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { WithSidebar } from "@/components/Sidebar";
import { PostList } from "@/components/PostList";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.baseUrl },
};

export default function HomePage() {
  return (
    <WithSidebar>
      <h1 className="sr-only">TechOps Wire: Excel, Windows, Linux and cloud tutorials</h1>
      <PostList page={1} />
    </WithSidebar>
  );
}
