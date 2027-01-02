import type { Metadata } from "next";
import { Ruler } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DeskHeightCalculator } from "@/components/tools/DeskHeightCalculator";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const metadata: Metadata = {
  title: "Ergonomic Desk & Chair Height Calculator (Sitting & Standing)",
  description:
    "Enter your height in feet/inches or centimeters to calculate your ideal ergonomic chair height, seated desk height, standing desk height, and monitor level.",
  alternates: {
    canonical: "/desk-calculator",
  },
};

export default function DeskCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Desk Height Calculator" },
        ]}
      />

      <header className="mb-10 max-w-3xl">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
          <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Free Ergonomic Tool</span>
        </span>
        <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Ergonomic Desk &amp; Chair{" "}
          <span className="italic text-sage-600">Height Calculator</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          Dial in your exact seated and standing dimensions in seconds. Based on
          standard anthropometric ratios, these numbers give you a precise
          starting point you can fine-tune to comfort.
        </p>
      </header>

      <DeskHeightCalculator />

      <section className="prose prose-auraposture mt-16 max-w-3xl">
        <h2>How to apply these measurements accurately</h2>
        <ol>
          <li>
            <strong>Measure from the floor:</strong> use a tape measure from the
            floor surface to the top of your compressed seat cushion and the top
            surface of your desk.
          </li>
          <li>
            <strong>Prioritize relaxed shoulders over exact inches:</strong>{" "}
            human limb proportions vary slightly. Once you set the starting
            numbers above, drop your shoulders and check that your forearms rest
            roughly parallel to the floor (90°–100° elbow bend).
          </li>
          <li>
            <strong>Save your standing preset:</strong> if you use a dual-motor
            standing desk, store both your seated and standing numbers in memory
            buttons so switching takes one touch.
          </li>
        </ol>
      </section>

      <div className="mt-16 print:hidden">
        <NewsletterForm source="desk-calculator" compact />
      </div>
    </div>
  );
}
