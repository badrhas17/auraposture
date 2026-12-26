import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Monitor,
  Moon,
  Activity,
  Armchair,
  ShieldCheck,
} from "lucide-react";
import { CATEGORIES } from "@/lib/config";
import { getAllPosts } from "@/lib/posts";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

const CATEGORY_ICONS = {
  bureau: Monitor,
  sommeil: Moon,
  sport: Activity,
  equipement: Armchair,
} as const;

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Hero section */}
      <section className="py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1.5 text-xs font-semibold text-sage-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Guides ergonomiques fondés sur la biomécanique</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-ink-900 sm:text-5xl">
              Retrouvez un dos apaisé et un poste de travail{" "}
              <span className="text-sage-600">vraiment adapté</span>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700 sm:text-lg">
              AuraPosture décrypte l&apos;ergonomie au quotidien avec des guides
              clairs, concrets et sans jargon : réglages de bureau, sommeil
              réparateur, mobilité douce et choix d&apos;équipement durable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/diagnostic-posture"
                className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-sage-700"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Faire mon diagnostic posture gratuit</span>
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-ink-900 transition-colors hover:border-sage-200 hover:bg-sage-50"
              >
                <span>Explorer les guides</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-sage-200/80 bg-surface p-6 shadow-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                Outil gratuit · 1 minute
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-ink-900">
                Routine d&apos;étirements sur-mesure par IA
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Répondez à 5 questions sur votre temps assis, vos zones de
                tension et votre matériel pour recevoir une routine claire de 8
                minutes adaptée à votre journée.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-sage-500" />
                  <span>4 exercices ciblés pas à pas + respiration</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-sage-500" />
                  <span>3 réglages immédiats de votre poste de travail</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-sage-500" />
                  <span>Gratuit, sans création de compte</span>
                </li>
              </ul>

              <Link
                href="/diagnostic-posture"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sage-50 px-4 py-3 text-sm font-semibold text-sage-800 transition-colors hover:bg-sage-100"
              >
                <span>Lancer le bilan en 5 questions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Piliers thématiques */}
      <section aria-labelledby="piliers-titre" className="py-10">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
              Nos 4 piliers
            </p>
            <h2
              id="piliers-titre"
              className="mt-1 font-display text-2xl font-bold text-ink-900"
            >
              Une approche globale de la posture
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.slug];
            return (
              <Link
                key={category.slug}
                href={`/blog?categorie=${category.slug}`}
                className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:border-sage-200 hover:bg-sage-50/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-100 text-sage-700 transition-colors group-hover:bg-sage-600 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                  {category.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Articles récents */}
      <section aria-labelledby="articles-recents-titre" className="py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">
              Guides éditoriaux
            </p>
            <h2
              id="articles-recents-titre"
              className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl"
            >
              Articles récents
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:text-sage-900"
          >
            <span>Voir tous les articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <ArticleCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* Bloc Newsletter */}
      <div className="py-10">
        <NewsletterForm source="accueil" />
      </div>
    </div>
  );
}
