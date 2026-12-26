import type { PostSummary } from "@/lib/posts";
import { ArticleCard } from "./ArticleCard";

interface RelatedPostsProps {
  posts: PostSummary[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="articles-similaires-titre"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
            Pour aller plus loin
          </p>
          <h2
            id="articles-similaires-titre"
            className="mt-1 font-display text-2xl font-bold text-ink-900"
          >
            Articles similaires
          </h2>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
