import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowUpRight } from "lucide-react";
import { getCategoryBySlug } from "@/lib/config";
import { formatDateFr, type PostSummary } from "@/lib/posts";

interface ArticleCardProps {
  post: PostSummary;
  priority?: boolean;
}

export function ArticleCard({ post, priority = false }: ArticleCardProps) {
  const category = getCategoryBySlug(post.category);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-sage-200 hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[1200/630] w-full overflow-hidden bg-sage-50"
      >
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          width={1200}
          height={630}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {category ? (
            <Link
              href={`/blog?categorie=${category.slug}`}
              className="rounded-full bg-sage-100 px-2.5 py-0.5 font-semibold text-sage-700 transition-colors hover:bg-sage-200"
            >
              {category.label}
            </Link>
          ) : null}
          <span className="inline-flex items-center gap-1 text-ink-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingLabel}
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink-900 transition-colors group-hover:text-sage-700">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-500">
          {post.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-xs text-ink-500">
          <time dateTime={post.date}>{formatDateFr(post.date)}</time>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-sage-700 transition-colors hover:text-sage-900"
          >
            <span>Lire</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
