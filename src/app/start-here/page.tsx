import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Armchair,
  CheckSquare,
  Compass,
  Activity,
  Moon,
  Ruler,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const metadata: Metadata = {
  title: "Start Here — The Complete Everyday Posture & Ergonomics Roadmap",
  description:
    "New to AuraPostura? Follow our 4-step roadmap to dial in your desk, build a 5-minute mobility habit, fix overnight sleep alignment, and choose supportive gear.",
  alternates: {
    canonical: "/start-here",
  },
};

const ROADMAP_STEPS = [
  {
    step: "Step 01",
    title: "Measure & dial in your current desk",
    icon: Ruler,
    summary:
      "Before spending a dollar on new furniture, align your existing chair, screen height, and lighting. Small geometry fixes eliminate half of daily neck and shoulder fatigue.",
    links: [
      { label: "Ergonomic Desk Height Calculator", href: "/desk-calculator", primary: true },
      { label: "Interactive 10-Point Desk Checklist", href: "/desk-checklist" },
      {
        label: "Guide: 7 Steps to Set Up an Ergonomic Workstation",
        href: "/blog/how-to-set-up-ergonomic-desk-workstation",
      },
    ],
  },
  {
    step: "Step 02",
    title: "Spot hidden habits & add 5 minutes of daily mobility",
    icon: Activity,
    summary:
      "Your best posture is your next posture. Catch subtle neck-straining habits and weave a calm 5-minute thoracic mobility sequence into your workday.",
    links: [
      {
        label: "Free AI Posture Check (5 Questions)",
        href: "/posture-check",
        primary: true,
      },
      {
        label: "7 Everyday Posture Mistakes That Strain Your Neck",
        href: "/blog/7-everyday-posture-habits-wearing-out-your-neck",
      },
      {
        label: "5-Minute Desk Mobility & Thoracic Stretching Routine",
        href: "/blog/5-minute-desk-mobility-thoracic-stretching-routine",
      },
    ],
  },
  {
    step: "Step 03",
    title: "Protect your spine while you sleep",
    icon: Moon,
    summary:
      "Waking up stiff undoes good daytime habits. Match your pillow loft and knee support to your natural sleep position so your discs rehydrate overnight.",
    links: [
      {
        label: "Best Sleeping Positions for Spine Alignment",
        href: "/blog/best-sleeping-positions-for-spine-alignment",
        primary: true,
      },
      { label: "Browse all Sleep guides", href: "/blog/category/sleep" },
    ],
  },
  {
    step: "Step 04",
    title: "Upgrade ergonomic gear intentionally",
    icon: Armchair,
    summary:
      "When you are ready to invest, ignore flashy gaming hype and check verifiable mechanics: synchro-tilt, seat depth sliders, dual-motor frames, and breathable materials.",
    links: [
      {
        label: "How to Choose an Ergonomic Chair & Standing Desk",
        href: "/blog/how-to-choose-ergonomic-chair-standing-desk",
        primary: true,
      },
      { label: "Browse all Gear guides", href: "/blog/category/gear" },
    ],
  },
];

export default function StartHerePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Start Here" }]}
      />

      <header className="mb-12 max-w-3xl">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>The AuraPostura Roadmap</span>
        </span>
        <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Start here: your 4-step path to a{" "}
          <span className="italic text-sage-600">calmer, stronger</span> back
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray sm:text-lg">
          Not sure where to begin? Follow these four high-leverage steps in
          order. Each step pairs one practical tool with our clearest pillar
          guides.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/posture-check" className="btn-primary">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Start with the Free Posture Check</span>
          </Link>
          <Link href="/desk-checklist" className="btn-secondary">
            <CheckSquare className="h-4 w-4" aria-hidden="true" />
            <span>Audit My Desk</span>
          </Link>
        </div>
      </header>

      <div className="space-y-6">
        {ROADMAP_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <section
              key={item.step}
              className="glass-card rounded-[2rem] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand text-sage-600">
                  <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </span>

                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
                    {item.step}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-warm-gray sm:text-base">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={
                          link.primary
                            ? "btn-primary text-xs sm:text-sm"
                            : "btn-secondary text-xs sm:text-sm"
                        }
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-16">
        <NewsletterForm source="start-here" />
      </div>
    </div>
  );
}
