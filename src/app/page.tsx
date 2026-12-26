import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Feather,
  Sparkles,
  Monitor,
  Moon,
  Activity,
  Armchair,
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
    <div className="pb-6">
      {/* 1. HERO ÉDITORIAL */}
      <section className="relative overflow-hidden border-b border-charcoal/6 bg-gradient-to-b from-alabaster via-alabaster to-sand/45">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-sage-500/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-sand-deep/55 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
              <Feather className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              Journal &amp; Ergonomie au quotidien
            </span>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.45rem]">
              Habiter son poste et son dos avec{" "}
              <span className="italic text-sage-600">justesse</span>, confort et sérénité.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-warm-gray sm:text-lg">
              Guides ergonomiques fondés sur la biomécanique pour libérer vos
              cervicales, préserver vos lombaires et aménager un espace de travail
              vraiment respectueux de votre corps.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/diagnostic-posture" className="btn-primary">
                <Sparkles className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Faire mon diagnostic gratuit
              </Link>
              <Link href="/blog" className="btn-secondary">
                <BookOpen className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Explorer le journal
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-charcoal/8 pt-6">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-warm-gray">
                  Approche
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-charcoal">
                  Biomécanique
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-warm-gray">
                  Bilan IA
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-sage-600">
                  5 questions
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-warm-gray">
                  Routines
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-charcoal">
                  5–10 min
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-sand shadow-soft">
              <Image
                src="/images/hero-ergonomie.jpg"
                alt="Poste de travail ergonomique lumineux aux teintes albâtre, bois clair et vert sauge"
                width={1200}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="glass-card mt-4 rounded-2xl p-4 sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-600">
                Outil offert · 1 minute
              </p>
              <p className="mt-1 font-serif text-lg font-medium leading-snug text-charcoal">
                Recevez votre routine d&apos;étirements sur-mesure adaptée à votre poste.
              </p>
              <Link
                href="/diagnostic-posture"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-sage-600 transition-colors hover:text-charcoal"
              >
                Lancer le diagnostic posture
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARTICLES PILIERS / À LA UNE */}
      <section
        aria-labelledby="articles-recents-titre"
        className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Articles piliers
            </span>
            <h2
              id="articles-recents-titre"
              className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl"
            >
              À la une du journal
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-warm-gray sm:text-base">
              Des dossiers documentés et accessibles pour ajuster votre poste,
              protéger votre colonne la nuit et choisir un matériel durable.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-600 transition-colors hover:text-charcoal"
          >
            Tous les articles
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <ArticleCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* 3. MISE EN AVANT DIAGNOSTIC POSTURE (GEMINI) */}
      <section
        aria-labelledby="diagnostic-spotlight-titre"
        className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-sage-500/20 bg-sand/70 p-7 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-sage-600">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                Diagnostic Posture IA
              </span>
              <h2
                id="diagnostic-spotlight-titre"
                className="mt-4 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl"
              >
                Libérez votre nuque et vos lombaires avec une routine{" "}
                <span className="italic text-sage-600">pensée pour vous</span>.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-warm-gray sm:text-base">
                En 5 questions simples (temps assis, zones sensibles, matériel
                utilisé), notre assistant propulsé par{" "}
                <strong className="font-medium text-charcoal">Google Gemini</strong>{" "}
                compose votre séance d&apos;étirements douce ainsi que 3 réglages
                immédiats pour votre bureau.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-4">
                  <p className="font-serif text-lg font-medium text-charcoal">
                    4 étirements guidés
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-gray">
                    Étapes claires, durée précise et repère respiratoire sans matériel.
                  </p>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <p className="font-serif text-lg font-medium text-charcoal">
                    3 réglages concrets
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-gray">
                    Adaptés à votre poste réel : laptop, écran externe ou assis-debout.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/diagnostic-posture" className="btn-primary">
                  Commencer mon diagnostic gratuit
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-soft">
                <Image
                  src="/images/posts/poste-travail-ergonomique.jpg"
                  alt="Bureau ergonomique minimaliste baigné de lumière naturelle"
                  width={1200}
                  height={750}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOS 4 PILIERS */}
      <section
        aria-labelledby="piliers-titre"
        className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
            Nos 4 piliers
          </span>
          <h2
            id="piliers-titre"
            className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl"
          >
            Une approche globale de votre posture
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.slug];
            return (
              <Link
                key={category.slug}
                href={`/blog?categorie=${category.slug}`}
                className="glass-card group flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-sage-600 transition-colors group-hover:bg-sage-600 group-hover:text-alabaster">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-medium text-charcoal transition-colors group-hover:text-sage-600">
                  {category.label}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-gray">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. NEWSLETTER */}
      <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8">
        <NewsletterForm source="accueil" />
      </div>
    </div>
  );
}
