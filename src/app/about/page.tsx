import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const metadata: Metadata = {
  title: "About AuraPosture",
  description:
    "Learn about AuraPosture's mission: making desk ergonomics, spinal health, and daily posture habits clear, practical, and grounded in biomechanics.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          Our mission
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Making ergonomics clear,{" "}
          <span className="italic text-sage-600">practical</span>, and calming for everyday life
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray sm:text-lg">
          AuraPosture is an independent publication dedicated to everyday
          posture, healthy workstation design, and relieving neck and back
          tension through simple, sustainable habits.
        </p>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="glass-card rounded-3xl p-6">
          <BookOpen className="h-6 w-6 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-medium text-charcoal">
            Clarity &amp; rigor
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            Our guides draw on established ergonomic principles and translate
            biomechanics into straightforward daily adjustments.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <HeartHandshake className="h-6 w-6 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-medium text-charcoal">
            Editorial independence
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            Before recommending any new chair or desk, we always show you how to
            get the most out of the workspace you already own.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <ShieldCheck className="h-6 w-6 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-medium text-charcoal">
            Health transparency
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            Preventive ergonomics never replaces clinical care. We clearly flag
            when symptoms warrant a physician or physical therapist.
          </p>
        </div>
      </div>

      <section className="prose prose-auraposture mt-12 max-w-none">
        <h2>Why AuraPosture exists</h2>
        <p>
          Remote work and screen-centered careers have made prolonged sitting
          nearly universal. When neck tightness or lower-back fatigue creeps in,
          it is surprisingly hard to separate overhyped posture gadgets from the
          small adjustments that genuinely make a difference.
        </p>
        <p>
          At AuraPosture, we champion a realistic philosophy: good posture is
          not a rigid, frozen pose held for eight hours. It is the interplay of
          a properly adjusted workstation, supportive overnight alignment, and
          gentle movement sprinkled throughout the day.
        </p>
        <h2>What you will find here</h2>
        <ul>
          <li>
            <strong>Step-by-step guides</strong> organized across four pillars:
            Desk, Sleep, Fitness, and Gear.
          </li>
          <li>
            A{" "}
            <Link href="/posture-check">free 5-question Posture Check</Link>{" "}
            that builds a custom stretching routine tailored to your setup.
          </li>
          <li>
            A concise <strong>Sunday newsletter</strong> with one back-care
            habit you can apply on Monday morning.
          </li>
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/posture-check" className="btn-primary">
          <span>Try the Posture Check</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/blog" className="btn-secondary">
          <span>Browse articles</span>
        </Link>
      </div>

      <div className="mt-16">
        <NewsletterForm source="about" compact />
      </div>
    </div>
  );
}
