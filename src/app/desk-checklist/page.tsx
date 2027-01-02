import type { Metadata } from "next";
import { CheckSquare } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DeskSetupChecklist } from "@/components/tools/DeskSetupChecklist";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const metadata: Metadata = {
  title: "Interactive 10-Point Ergonomic Desk Setup Checklist",
  description:
    "Audit your workstation in 2 minutes with our interactive 10-point ergonomic checklist. Get an instant desk score, tailored quick fixes, and a printable PDF sheet.",
  alternates: {
    canonical: "/desk-checklist",
  },
};

export default function DeskChecklistPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Desk Setup Checklist" },
        ]}
      />

      <header className="mb-10 max-w-3xl">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
          <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>2-Minute Workstation Audit</span>
        </span>
        <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Interactive Ergonomic{" "}
          <span className="italic text-sage-600">Desk Checklist</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          Check off each ergonomic cue that matches your current workstation.
          Your progress saves automatically in your browser, and you can print
          or save your audit as a clean PDF.
        </p>
      </header>

      <DeskSetupChecklist />

      <div className="mt-16 print:hidden">
        <NewsletterForm source="desk-checklist" compact />
      </div>
    </div>
  );
}
