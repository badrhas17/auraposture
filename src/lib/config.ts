function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return `https://${vercelPreview.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "http://localhost:3000";
}

export const SITE_CONFIG = {
  name: "AuraPosture",
  tagline: "Ergonomie, posture au quotidien et bien-être dorsal",
  description:
    "Guides pratiques basés sur les principes ergonomiques pour préserver votre dos, aménager votre poste de travail et améliorer votre posture au bureau, dans le sport et pendant le sommeil.",
  locale: "fr_FR",
  lang: "fr",
  email: "contact@auraposture.fr",
  url: resolveSiteUrl(),
} as const;

export const GOOGLE_INTEGRATIONS = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "",
  adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID?.trim() || "",
} as const;

export interface CategoryMeta {
  slug: "bureau" | "sommeil" | "sport" | "equipement";
  label: "Bureau" | "Sommeil" | "Sport" | "Équipement";
  description: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    slug: "bureau",
    label: "Bureau",
    description:
      "Réglages de poste, télétravail, hauteur d'écran et micro-pauses actives.",
  },
  {
    slug: "sommeil",
    label: "Sommeil",
    description:
      "Positions de sommeil, alignement cervical, oreillers et récupération nocturne.",
  },
  {
    slug: "sport",
    label: "Sport",
    description:
      "Mobilité thoracique, gainage doux, étirements et prévention des tensions dorsales.",
  },
  {
    slug: "equipement",
    label: "Équipement",
    description:
      "Guides d'achat objectifs : chaises ergonomiques, bureaux assis-debout et accessoires.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/blog", label: "Blog" },
  { href: "/diagnostic-posture", label: "Diagnostic Posture" },
  { href: "/a-propos", label: "À propos" },
] as const;
