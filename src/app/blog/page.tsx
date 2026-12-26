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
  title: "Blog — Guides Ergonomie, Posture et Bien-être Dorsal",
  description:
    "Tous les dossiers AuraPosture classés par thématique : aménagement de bureau, sommeil et colonne vertébrale, sport préventif et choix d'équipement ergonomique.",
  alternates: {
    canonical: "/blog",
  },
};

interface BlogPageProps {
  searchParams: Promise<{ categorie?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const resolvedSearchParams = await searchParams;
  const allPosts = getAllPosts();

  const rawCategory = resolvedSearchParams.categorie?.toLowerCase() ?? "";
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
          { label: "Accueil", href: "/" },
          { label: "Blog", href: activeCategory ? "/blog" : undefined },
          ...(validCategory ? [{ label: validCategory.label }] : []),
        ]}
      />

      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          Journal AuraPosture
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
          {validCategory ? (
            <>
              Guides{" "}
              <span className="italic text-sage-600">
                « {validCategory.label} »
              </span>
            </>
          ) : (
            <>
              Tous nos guides{" "}
              <span className="italic text-sage-600">ergonomie &amp; posture</span>
            </>
          )}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          {validCategory
            ? validCategory.description
            : "Des dossiers pratiques et structurés pour aménager votre espace, soulager les tensions du quotidien et bâtir des habitudes posturales durables."}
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
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <h2 className="font-display text-xl font-bold text-ink-900">
            Nouveaux articles « {validCategory?.label} » en préparation
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-500">
            Notre rédaction prépare actuellement des guides détaillés pour cette
            catégorie. En attendant, découvrez nos autres dossiers ou faites le
            point sur votre posture.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/blog"
              className="rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700"
            >
              Voir tous les articles
            </Link>
            <Link
              href="/diagnostic-posture"
              className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 hover:bg-sage-50"
            >
              Faire le diagnostic posture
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
