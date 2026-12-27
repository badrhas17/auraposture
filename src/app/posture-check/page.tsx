import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostureDiagnosticForm } from "@/components/diagnostic/PostureDiagnosticForm";

export const metadata: Metadata = {
  title: "Free Posture Check — Personalized Stretching Routine",
  description:
    "Answer 5 quick questions about your sitting hours, tension spots, and workstation to receive a free personalized stretching routine and ergonomic setup tips.",
  alternates: {
    canonical: "/posture-check",
  },
};

export default function PostureCheckPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Posture Check" },
        ]}
      />

      <header className="mb-10 max-w-2xl">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Free tool powered by Google Gemini</span>
        </span>
        <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Your posture check in{" "}
          <span className="italic text-sage-600">5 questions</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          Share your daily sitting time, areas of tension, and current desk
          setup. Our ergonomic assistant generates a gentle stretching routine
          and 3 immediate adjustments in seconds.
        </p>
      </header>

      <PostureDiagnosticForm />
    </div>
  );
}
