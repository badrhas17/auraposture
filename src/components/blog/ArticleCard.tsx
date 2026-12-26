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
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-glass">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-sand"
      >
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          width={1200}
          height={750}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {category ? (
          <span className="glass-pill absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide text-charcoal">
            {category.label}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-warm-gray">
          <time dateTime={post.date}>{formatDateFr(post.date)}</time>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
            {post.readingLabel}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-charcoal transition-colors group-hover:text-sage-600">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-warm-gray">
          {post.description}
        </p>

        <div className="mt-6 border-t border-charcoal/6 pt-4">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-600 transition-colors hover:text-charcoal"
          >
            <span>Lire l&apos;article</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
