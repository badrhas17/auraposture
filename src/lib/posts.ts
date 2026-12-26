import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import readingTime from "reading-time";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { CategorySlug } from "./config";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  category: CategorySlug;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  tags: string[];
  featured?: boolean;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface PostSummary extends PostFrontmatter {
  slug: string;
  readingMinutes: number;
  readingLabel: string;
}

export interface CompiledPost extends PostSummary {
  headings: TocHeading[];
  Content: React.ComponentType<{ components?: Record<string, React.ComponentType<never>> }>;
}

interface HastNode {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: { id?: string };
  children?: HastNode[];
}

function extractTextFromHast(node: HastNode): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  if (Array.isArray(node.children)) {
    return node.children.map(extractTextFromHast).join("");
  }
  return "";
}

function collectHeadingsPlugin(headings: TocHeading[]) {
  return () => (tree: HastNode) => {
    const walk = (node: HastNode) => {
      if (
        node.type === "element" &&
        (node.tagName === "h2" || node.tagName === "h3")
      ) {
        const id = node.properties?.id;
        const text = extractTextFromHast(node).trim();
        if (id && text) {
          headings.push({
            id,
            text,
            level: node.tagName === "h2" ? 2 : 3,
          });
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          walk(child);
        }
      }
    };
    walk(tree);
  };
}

function formatReadingTimeFr(minutes: number): string {
  const rounded = Math.max(1, Math.ceil(minutes));
  return `${rounded} min de lecture`;
}

export const getAllPosts = cache((): PostSummary[] => {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files.map((fileName) => {
    const slug = fileName.replace(/\.mdx?$/, "");
    const fullPath = path.join(POSTS_DIR, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);
    const frontmatter = data as PostFrontmatter;

    return {
      ...frontmatter,
      slug,
      tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
      readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
      readingLabel: formatReadingTimeFr(stats.minutes),
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
});

export const getPostBySlug = cache(
  async (slug: string): Promise<CompiledPost | null> => {
    const safeSlug = slug.replace(/[^a-z0-9-]/gi, "");
    if (!safeSlug || safeSlug !== slug) {
      return null;
    }

    const mdxPath = path.join(POSTS_DIR, `${safeSlug}.mdx`);
    if (!fs.existsSync(mdxPath)) {
      return null;
    }

    const raw = fs.readFileSync(mdxPath, "utf8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);
    const frontmatter = data as PostFrontmatter;
    const headings: TocHeading[] = [];

    const compiled = await evaluate(content, {
      ...runtime,
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, collectHeadingsPlugin(headings)],
    });

    return {
      ...frontmatter,
      slug: safeSlug,
      tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
      readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
      readingLabel: formatReadingTimeFr(stats.minutes),
      headings,
      Content: compiled.default as CompiledPost["Content"],
    };
  }
);

export function getRelatedPosts(
  currentSlug: string,
  category: CategorySlug,
  tags: string[],
  limit = 3
): PostSummary[] {
  const all = getAllPosts().filter((post) => post.slug !== currentSlug);
  const tagSet = new Set(tags.map((t) => t.toLowerCase()));

  return all
    .map((post) => {
      let score = post.category === category ? 3 : 0;
      for (const tag of post.tags) {
        if (tagSet.has(tag.toLowerCase())) {
          score += 1;
        }
      }
      return { post, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.post);
}

export function formatDateFr(isoDate: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
}
