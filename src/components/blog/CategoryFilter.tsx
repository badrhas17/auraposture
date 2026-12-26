import Link from "next/link";
import { CATEGORIES, type CategorySlug } from "@/lib/config";

interface CategoryFilterProps {
  activeCategory?: CategorySlug;
  counts: Record<string, number>;
  totalCount: number;
}

export function CategoryFilter({
  activeCategory,
  counts,
  totalCount,
}: CategoryFilterProps) {
  return (
    <nav aria-label="Filtrer les articles par catégorie" className="mb-10">
      <ul className="flex flex-wrap gap-2.5">
        <li>
          <Link
            href="/blog"
            aria-current={!activeCategory ? "page" : undefined}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
              !activeCategory
                ? "border-sage-600 bg-sage-600 text-alabaster shadow-xs"
                : "border-charcoal/12 bg-white/75 text-charcoal/85 backdrop-blur-sm hover:border-sage-500/40 hover:bg-sand/70"
            }`}
          >
            <span>Tous les articles</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-xs ${
                !activeCategory
                  ? "bg-white/20 text-alabaster"
                  : "bg-sand text-warm-gray"
              }`}
            >
              {totalCount}
            </span>
          </Link>
        </li>

        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.slug;
          const count = counts[category.slug] ?? 0;

          return (
            <li key={category.slug}>
              <Link
                href={`/blog?categorie=${category.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "border-sage-600 bg-sage-600 text-alabaster shadow-xs"
                    : "border-charcoal/12 bg-white/75 text-charcoal/85 backdrop-blur-sm hover:border-sage-500/40 hover:bg-sand/70"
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
                  {count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
