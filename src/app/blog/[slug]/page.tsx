import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, RefreshCw, User } from "lucide-react";
import { getCategoryBySlug, SITE_CONFIG } from "@/lib/config";
import {
  formatDateEn,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/posts";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { mdxComponents, PostureCheckCta } from "@/components/blog/MdxComponents";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { ArticleShareBar } from "@/components/blog/ArticleShareBar";
import { AuthorBioBox } from "@/components/blog/AuthorBioBox";
import { AdSlot } from "@/components/marketing/AdSlot";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";
import { CommentsSection } from "@/components/blog/CommentsSection";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 3600;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article not found",
    };
  }

  const canonicalUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updatedAt || post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: `${SITE_CONFIG.url}${post.coverImage}`,
          width: 1200,
          height: 630,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`${SITE_CONFIG.url}${post.coverImage}`],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = getCategoryBySlug(post.category);
  const relatedPosts = getRelatedPosts(post.slug, post.category, post.tags, 3);
  const canonicalUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const coverAbsoluteUrl = `${SITE_CONFIG.url}${post.coverImage}`;
  const showUpdated = Boolean(post.updatedAt && post.updatedAt !== post.date);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: coverAbsoluteUrl,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    inLanguage: "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    articleSection: category?.label ?? post.category,
    keywords: post.tags.join(", "),
  };

  const Content = post.Content;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <ReadingProgressBar />
      <JsonLd data={blogPostingJsonLd} />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          ...(category
            ? [{ label: category.label, href: `/blog/category/${category.slug}` }]
            : []),
          { label: post.title },
        ]}
      />

      <article>
        <header className="max-w-3xl">
          {category ? (
            <Link
              href={`/blog/category/${category.slug}`}
              className="inline-flex rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700 hover:bg-sage-200"
            >
              {category.label}
            </Link>
          ) : null}

          <h1 className="mt-4 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-warm-gray sm:text-lg">
            {post.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-charcoal/8 py-3.5 text-xs text-warm-gray">
            <span className="inline-flex items-center gap-1.5 font-medium text-charcoal">
              <User className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
              Published{" "}
              <time dateTime={post.date}>{formatDateEn(post.date)}</time>
            </span>
            {showUpdated && post.updatedAt ? (
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                Updated{" "}
                <time dateTime={post.updatedAt}>
                  {formatDateEn(post.updatedAt)}
                </time>
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
              {post.readingLabel}
            </span>
          </div>
        </header>

        <figure className="mt-8 overflow-hidden rounded-[2rem] border border-white/80 bg-sand shadow-soft">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            width={1200}
            height={750}
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="aspect-[16/9] w-full object-cover"
          />
        </figure>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="lg:hidden">
              <TableOfContents headings={post.headings} />
            </div>

            <div className="prose prose-lg prose-auraposture max-w-none">
              <Content components={mdxComponents as Record<string, React.ComponentType<never>>} />
            </div>

            <ArticleShareBar
              title={post.title}
              url={canonicalUrl}
              imageUrl={coverAbsoluteUrl}
            />

            <AdSlot slot="article-bottom" format="auto" />

            {post.slug !== "5-minute-desk-mobility-thoracic-stretching-routine" ? (
              <PostureCheckCta />
            ) : null}

            <AuthorBioBox author={post.author} role={post.authorRole} />

            {post.tags.length > 0 ? (
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-charcoal/8 pt-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
                  Topics:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-charcoal/10 bg-white/80 px-3 py-1 text-xs text-charcoal/80"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-8 rounded-2xl border border-charcoal/8 bg-sand/55 p-5 text-xs leading-relaxed text-warm-gray">
              <strong className="font-semibold text-charcoal">
                Editorial note:
              </strong>{" "}
              this guide is written for ergonomic education and daily
              prevention. It does not replace a clinical evaluation by a
              physician or physical therapist if you have acute or persistent
              pain.
            </div>

            <CommentsSection slug={post.slug} />
          </div>

          <div className="hidden lg:col-span-4 lg:block print:hidden">
            <TableOfContents headings={post.headings} />
          </div>
        </div>
      </article>

      <div className="mt-14 print:hidden">
        <NewsletterForm source={`article:${post.slug}`} compact />
      </div>

      <div className="print:hidden">
        <RelatedPosts posts={relatedPosts} />
      </div>
    </div>
  );
}
