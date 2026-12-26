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
        <div className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-800">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Outil gratuit propulsé par Google Gemini</span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          Votre diagnostic posture en 5 questions
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">
          Indiquez votre temps passé assis, vos zones d&apos;inconfort et votre
          poste actuel. Notre assistant ergonomique conçoit en quelques secondes
          une routine d&apos;étirements douce et 3 ajustements immédiats.
        </p>
      </header>

      <PostureDiagnosticForm />
    </div>
  );
}
