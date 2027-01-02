import type { PostSummary } from "@/lib/post-types";
import { ArticleCard } from "./ArticleCard";

interface RelatedPostsProps {
  posts: PostSummary[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="related-articles-heading"
      className="mt-16 border-t border-charcoal/8 pt-12"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
            Keep reading
          </p>
          <h2
            id="related-articles-heading"
            className="mt-1 font-serif text-3xl font-medium text-charcoal"
          >
            Related articles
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
