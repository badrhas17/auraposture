"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { CATEGORIES, type CategorySlug } from "@/lib/config";
import type { PostSummary } from "@/lib/post-types";
import { ArticleCard } from "./ArticleCard";

interface BlogExplorerProps {
  posts: PostSummary[];
}

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const cat of CATEGORIES) map[cat.slug] = 0;
    for (const post of posts) {
      map[post.category] = (map[post.category] ?? 0) + 1;
    }
    return map;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory !== "all" && post.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        post.title,
        post.description,
        post.category,
        post.author,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, activeCategory, query]);

  return (
    <div>
      {/* Search + Category Filter Bar */}
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filter articles by category">
          <ul className="flex flex-wrap gap-2">
            <li>
              <button
                type="button"
                aria-pressed={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  activeCategory === "all"
                    ? "border-sage-600 bg-sage-600 text-alabaster shadow-xs"
                    : "border-charcoal/12 bg-white/75 text-charcoal/85 hover:border-sage-500/40 hover:bg-sand/70"
                }`}
              >
                <span>All</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs ${
                    activeCategory === "all"
                      ? "bg-white/20 text-alabaster"
                      : "bg-sand text-warm-gray"
                  }`}
                >
                  {posts.length}
                </span>
              </button>
            </li>

            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.slug;
              return (
                <li key={category.slug}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category.slug)}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                      isActive
                        ? "border-sage-600 bg-sage-600 text-alabaster shadow-xs"
                        : "border-charcoal/12 bg-white/75 text-charcoal/85 hover:border-sage-500/40 hover:bg-sand/70"
                    }`}
                  >
                    <span>{category.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-xs ${
                        isActive
                          ? "bg-white/20 text-alabaster"
                          : "bg-sand text-warm-gray"
                      }`}
                    >
                      {counts[category.slug] ?? 0}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <search className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search-input" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-gray"
            aria-hidden="true"
          />
          <input
            id="blog-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Search neck, chair, pillow..."
            className="min-h-11 w-full rounded-full border border-charcoal/12 bg-white/85 pl-10 pr-10 text-base text-charcoal placeholder:text-warm-gray/75 focus:border-sage-600 focus:outline-none sm:text-sm"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-warm-gray hover:bg-sand hover:text-charcoal"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </search>
      </div>

      {/* Category hub quick links for SEO crawlers & direct browsing */}
      <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-warm-gray">
        <span>Browse dedicated topic hubs:</span>
        {CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            href={`/blog/category/${category.slug}`}
            className="font-medium text-sage-600 underline decoration-sage-500/40 underline-offset-4 hover:text-charcoal"
          >
            {category.label}
          </Link>
        ))}
      </div>

      {/* Results */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <ArticleCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-10 text-center">
          <h2 className="font-serif text-2xl font-medium text-charcoal">
            No guides match “{query}”
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-warm-gray">
            Try a broader keyword like <em>neck</em>, <em>desk</em>,{" "}
            <em>sleep</em>, or <em>chair</em>, or reset your filters.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="btn-primary"
            >
              Reset filters
            </button>
            <Link href="/posture-check" className="btn-secondary">
              Take the Posture Check
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
