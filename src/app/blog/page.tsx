import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { AdSlot } from "@/components/marketing/AdSlot";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog — Ergonomics, Posture & Back Well-Being Guides",
  description:
    "Browse all AuraPostura guides by topic: desk ergonomics, spinal sleep alignment, preventive mobility, and objective ergonomic gear reviews.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const allPosts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          AuraPostura Journal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
          All ergonomics &amp;{" "}
          <span className="italic text-sage-600">posture</span> guides
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          Structured, practical dossiers to set up your workspace, ease daily
          stiffness, and build lasting spinal habits.
        </p>
      </header>

      <BlogExplorer posts={allPosts} />

      <AdSlot slot="blog-index-horizontal" format="horizontal" />

      <div className="mt-16">
        <NewsletterForm source="blog" compact />
      </div>
    </div>
  );
}
