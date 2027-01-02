const DEFAULT_SITE_URL = "https://aurapostura.com";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  return DEFAULT_SITE_URL;
}

export const SITE_CONFIG = {
  name: "AuraPostura",
  tagline: "Everyday Ergonomics, Posture & Back Well-Being",
  description:
    "Biomechanics-informed guides to relieve neck and back tension, set up an ergonomic workstation, and build sustainable posture habits across desk work, sleep, and movement.",
  locale: "en_US",
  lang: "en",
  email: "contact@aurapostura.com",
  url: resolveSiteUrl(),
} as const;

export const GOOGLE_INTEGRATIONS = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "",
  adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID?.trim() || "",
} as const;

export const COMMENTS_CONFIG = {
  giscusRepo: process.env.NEXT_PUBLIC_GISCUS_REPO?.trim() || "badrhas17/auraposture",
  giscusRepoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID?.trim() || "",
  giscusCategory: process.env.NEXT_PUBLIC_GISCUS_CATEGORY?.trim() || "Announcements",
  giscusCategoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID?.trim() || "",
} as const;

export interface CategoryMeta {
  slug: "desk" | "sleep" | "fitness" | "gear";
  label: "Desk" | "Sleep" | "Fitness" | "Gear";
  description: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    slug: "desk",
    label: "Desk",
    description:
      "Workstation setup, remote work ergonomics, monitor height, and active micro-breaks.",
  },
  {
    slug: "sleep",
    label: "Sleep",
    description:
      "Healthy sleeping positions, cervical alignment, pillows, and overnight spinal recovery.",
  },
  {
    slug: "fitness",
    label: "Fitness",
    description:
      "Thoracic mobility, gentle core stability, daily stretches, and tension prevention.",
  },
  {
    slug: "gear",
    label: "Gear",
    description:
      "Objective buying guides for ergonomic chairs, sit-stand desks, and supportive accessories.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/start-here", label: "Start Here" },
  { href: "/blog", label: "Blog" },
  { href: "/desk-calculator", label: "Desk Calculator" },
  { href: "/posture-check", label: "Posture Check" },
  { href: "/about", label: "About" },
] as const;
