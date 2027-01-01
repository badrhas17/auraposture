import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, getCategoryBySlug, type CategorySlug } from "@/lib/config";
import { getAllPosts } from "@/lib/posts";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { AdSlot } from "@/components/marketing/AdSlot";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const metadata: Metadata = {
  title: "Blog — Ergonomics, Posture & Back Well-Being Guides",
  description:
    "Browse all AuraPostura guides by topic: desk ergonomics, spinal sleep alignment, preventive mobility, and objective ergonomic gear reviews.",
  alternates: {
    canonical: "/blog",
  },
};

interface BlogPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedSearchParams = await searchParams;
  const allPosts = getAllPosts();

  const rawCategory = resolvedSearchParams.category?.toLowerCase() ?? "";
  const validCategory = getCategoryBySlug(rawCategory);
  const activeCategory: CategorySlug | undefined = validCategory?.slug;

  const counts: Record<string, number> = {};
  for (const cat of CATEGORIES) {
    counts[cat.slug] = 0;
  }
  for (const post of allPosts) {
    counts[post.category] = (counts[post.category] ?? 0) + 1;
  }

  const filteredPosts = activeCategory
    ? allPosts.filter((post) => post.category === activeCategory)
    : allPosts;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: activeCategory ? "/blog" : undefined },
          ...(validCategory ? [{ label: validCategory.label }] : []),
        ]}
      />

      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          AuraPostura Journal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
          {validCategory ? (
            <>
              <span className="italic text-sage-600">{validCategory.label}</span>{" "}
              guides
            </>
          ) : (
            <>
              All ergonomics &amp;{" "}
              <span className="italic text-sage-600">posture</span> guides
            </>
          )}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          {validCategory
            ? validCategory.description
            : "Structured, practical dossiers to set up your workspace, ease daily stiffness, and build lasting spinal habits."}
        </p>
      </header>

      <CategoryFilter
        activeCategory={activeCategory}
        counts={counts}
        totalCount={allPosts.length}
      />

      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <ArticleCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-10 text-center">
          <h2 className="font-serif text-2xl font-medium text-charcoal">
            New “{validCategory?.label}” guides are on the way
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-warm-gray">
            Our editorial team is putting the finishing touches on upcoming
            articles in this category. In the meantime, explore our other guides
            or run your personalized posture check.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/blog" className="btn-primary">
              View all articles
            </Link>
            <Link href="/posture-check" className="btn-secondary">
              Take the Posture Check
            </Link>
          </div>
        </div>
      )}

      <AdSlot slot="blog-index-horizontal" format="horizontal" />

      <div className="mt-16">
        <NewsletterForm source="blog" compact />
      </div>
    </div>
  );
}
