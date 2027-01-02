import type { CategorySlug } from "./config";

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

export function formatDateEn(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(isoDate));
}
