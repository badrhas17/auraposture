import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Compass,
  Feather,
  Ruler,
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
  desk: Monitor,
  sleep: Moon,
  fitness: Activity,
  gear: Armchair,
} as const;

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="pb-6">
      {/* 1. EDITORIAL HERO */}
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
              Journal &amp; Everyday Ergonomics
            </span>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.45rem]">
              Inhabit your desk and your spine with{" "}
              <span className="italic text-sage-600">ease</span>, alignment, and calm.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-warm-gray sm:text-lg">
              Biomechanics-informed guides to relieve neck and lower-back
              tension, fine-tune your workstation, and build sustainable posture
              habits across work, sleep, and daily movement.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/posture-check" className="btn-primary">
                <Sparkles className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Take the Free Posture Check
              </Link>
              <Link href="/start-here" className="btn-secondary">
                <Compass className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Start Here Guide
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-charcoal/8 pt-6">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-warm-gray">
                  Approach
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium text-charcoal">
                  Biomechanics
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-warm-gray">
                  AI Check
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
                alt="Sunlit minimalist ergonomic home workspace in warm alabaster, natural oak, and muted sage tones"
                width={1200}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="glass-card mt-4 rounded-2xl p-4 sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-600">
                Free Tool · 1 Minute
              </p>
              <p className="mt-1 font-serif text-lg font-medium leading-snug text-charcoal">
                Get a tailored stretching routine built around your exact desk setup.
              </p>
              <Link
                href="/posture-check"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-sage-600 transition-colors hover:text-charcoal"
              >
                Start your posture check
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTICLES */}
      <section
        aria-labelledby="recent-articles-heading"
        className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Pillar Guides
            </span>
            <h2
              id="recent-articles-heading"
              className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl"
            >
              Latest from the journal
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-warm-gray sm:text-base">
              Clear, actionable guides to dial in your workspace, protect your
              spine overnight, and choose supportive gear that actually lasts.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-600 transition-colors hover:text-charcoal"
          >
            All articles
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <ArticleCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* 3. AI POSTURE CHECK SPOTLIGHT */}
      <section
        aria-labelledby="posture-check-spotlight-heading"
        className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-sage-500/20 bg-sand/70 p-7 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-sage-600">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                AI Posture Check
              </span>
              <h2
                id="posture-check-spotlight-heading"
                className="mt-4 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl"
              >
                Release neck and lower-back stiffness with a routine{" "}
                <span className="italic text-sage-600">built for you</span>.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-warm-gray sm:text-base">
                Answer 5 quick questions about your sitting hours, tight spots,
                and desk setup. Our ergonomic assistant powered by{" "}
                <strong className="font-medium text-charcoal">Google Gemini</strong>{" "}
                crafts a gentle stretching plan plus 3 immediate desk tweaks.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-4">
                  <p className="font-serif text-lg font-medium text-charcoal">
                    4 guided stretches
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-gray">
                    Step-by-step instructions, timing, and breathing cues with no gear needed.
                  </p>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <p className="font-serif text-lg font-medium text-charcoal">
                    3 desk adjustments
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-gray">
                    Tailored to your real setup: laptop, external display, or sit-stand desk.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/posture-check" className="btn-primary">
                  Start my free posture check
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-soft">
                <Image
                  src="/images/posts/poste-travail-ergonomique.jpg"
                  alt="Warm oak ergonomic desk workstation in soft natural window light"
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

      {/* 4. FREE ERGONOMIC TOOLS */}
      <section
        aria-labelledby="tools-heading"
        className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Free Interactive Guides
            </span>
            <h2
              id="tools-heading"
              className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl"
            >
              Practical tools for your workstation
            </h2>
          </div>
          <Link
            href="/start-here"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sage-600 transition-colors hover:text-charcoal"
          >
            See the 4-step roadmap
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Link
            href="/desk-calculator"
            className="glass-card group flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-sage-600 transition-colors group-hover:bg-sage-600 group-hover:text-alabaster">
              <Ruler className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-medium text-charcoal transition-colors group-hover:text-sage-600">
              Desk Height Calculator
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-gray">
              Enter your height to get exact seated, standing, chair, and monitor dimensions.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sage-600">
              Calculate my numbers <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/desk-checklist"
            className="glass-card group flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-sage-600 transition-colors group-hover:bg-sage-600 group-hover:text-alabaster">
              <CheckSquare className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-medium text-charcoal transition-colors group-hover:text-sage-600">
              10-Point Desk Checklist
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-gray">
              Audit your workspace in 2 minutes, get an ergonomic score, and print a PDF sheet.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sage-600">
              Run my desk audit <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/start-here"
            className="glass-card group flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-sage-600 transition-colors group-hover:bg-sage-600 group-hover:text-alabaster">
              <BookOpen className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-medium text-charcoal transition-colors group-hover:text-sage-600">
              Start Here Roadmap
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-gray">
              Follow our 4-step path covering desk geometry, 5-minute mobility, sleep, and gear.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sage-600">
              Follow the roadmap <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* 5. FOUR PILLARS */}
      <section
        aria-labelledby="pillars-heading"
        className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
            Our 4 Pillars
          </span>
          <h2
            id="pillars-heading"
            className="mt-2 font-serif text-3xl font-medium text-charcoal sm:text-4xl"
          >
            A complete approach to posture
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.slug];
            return (
              <Link
                key={category.slug}
                href={`/blog/category/${category.slug}`}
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
        <NewsletterForm source="home" />
      </div>
    </div>
  );
}
