import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/lib/config";
import { getAllPosts } from "@/lib/posts";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const revalidate = 3600;

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryBySlug(category.toLowerCase());
  if (!meta) {
    return { title: "Category not found" };
  }

  return {
    title: `${meta.label} Guides — Ergonomics & Posture`,
    description: meta.description,
    alternates: {
      canonical: `/blog/category/${meta.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const meta = getCategoryBySlug(category.toLowerCase());

  if (!meta) {
    notFound();
  }

  const allPosts = getAllPosts();
  const posts = allPosts.filter((post) => post.category === meta.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: meta.label },
        ]}
      />

      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          Topic Hub · AuraPostura
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
          <span className="italic text-sage-600">{meta.label}</span> guides
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          {meta.description}
        </p>
      </header>

      <nav aria-label="Switch category" className="mb-10">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href="/blog"
              className="inline-flex min-h-10 items-center rounded-full border border-charcoal/12 bg-white/75 px-4 py-1.5 text-sm font-medium text-charcoal/85 hover:border-sage-500/40 hover:bg-sand/70"
            >
              All articles ({allPosts.length})
            </Link>
          </li>
          {CATEGORIES.map((cat) => {
            const isActive = cat.slug === meta.slug;
            const count = allPosts.filter((p) => p.category === cat.slug).length;
            return (
              <li key={cat.slug}>
                <Link
                  href={`/blog/category/${cat.slug}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? "border-sage-600 bg-sage-600 text-alabaster"
                      : "border-charcoal/12 bg-white/75 text-charcoal/85 hover:border-sage-500/40 hover:bg-sand/70"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-xs ${
                      isActive
                        ? "bg-white/20 text-alabaster"
                        : "bg-sand text-warm-gray"
                    }`}
                  >
                    {count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <ArticleCard key={post.slug} post={post} priority={index === 0} />
        ))}
      </div>

      <div className="mt-16">
        <NewsletterForm source={`category:${meta.slug}`} compact />
      </div>
    </div>
  );
}
