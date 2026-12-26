import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PostureDiagnosticForm } from "@/components/diagnostic/PostureDiagnosticForm";

export const metadata: Metadata = {
  title: "Diagnostic Posture Gratuit — Routine d'Étirements Personnalisée",
  description:
    "Répondez à 5 questions sur votre temps assis, vos zones de tension et votre matériel pour recevoir gratuitement une routine d'étirements et des réglages ergonomiques adaptés.",
  alternates: {
    canonical: "/diagnostic-posture",
  },
};

export default function DiagnosticPosturePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Diagnostic Posture" },
        ]}
      />

      <header className="mb-10 max-w-2xl">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Outil gratuit propulsé par Google Gemini</span>
        </span>
        <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Votre diagnostic posture en{" "}
          <span className="italic text-sage-600">5 questions</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray">
          Indiquez votre temps passé assis, vos zones d&apos;inconfort et votre
          poste actuel. Notre assistant ergonomique conçoit en quelques secondes
          une routine d&apos;étirements douce et 3 ajustements immédiats.
        </p>
      </header>

      <PostureDiagnosticForm />
    </div>
  );
}
