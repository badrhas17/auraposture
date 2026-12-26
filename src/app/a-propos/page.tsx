import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { NewsletterForm } from "@/components/marketing/NewsletterForm";

export const metadata: Metadata = {
  title: "À propos d'AuraPosture",
  description:
    "Découvrez la mission d'AuraPosture : vulgariser l'ergonomie de bureau, la prévention dorsale et les habitudes posturales durables avec rigueur et simplicité.",
  alternates: {
    canonical: "/a-propos",
  },
};

export default function AProposPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          Notre démarche
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
          Rendre l&apos;ergonomie claire,{" "}
          <span className="italic text-sage-600">concrète</span> et apaisante au quotidien
        </h1>
        <p className="mt-4 text-base leading-relaxed text-warm-gray sm:text-lg">
          AuraPosture est un média indépendant dédié à la santé posturale, à
          l&apos;aménagement du poste de travail et à la prévention des tensions
          du dos et des cervicales.
        </p>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="glass-card rounded-3xl p-6">
          <BookOpen className="h-6 w-6 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-medium text-charcoal">
            Clarté &amp; rigueur
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            Nos guides s&apos;appuient sur les recommandations ergonomiques
            reconnues et traduisent la biomécanique en gestes simples.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <HeartHandshake className="h-6 w-6 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-medium text-charcoal">
            Indépendance éditoriale
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            Avant de recommander un équipement, nous expliquons toujours comment
            mieux régler ce que vous possédez déjà.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <ShieldCheck className="h-6 w-6 text-sage-600" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-medium text-charcoal">
            Prudence médicale
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            La prévention ne remplace jamais un diagnostic clinique. Nous
            rappelons systématiquement quand consulter un professionnel.
          </p>
        </div>
      </div>

      <section className="prose prose-auraposture mt-12 max-w-none">
        <h2>Pourquoi AuraPosture existe</h2>
        <p>
          L&apos;essor du télétravail et des métiers numériques a rendu la
          position assise prolongée quasi universelle. Face aux douleurs de
          nuque ou de lombaires, il est souvent difficile de faire le tri entre
          les promesses marketing d&apos;accessoires miracles et les vrais
          leviers efficaces.
        </p>
        <p>
          Chez AuraPosture, nous défendons une vision pragmatique : la posture
          idéale n&apos;est pas une position rigide figée pendant huit heures,
          mais l&apos;équilibre entre un poste correctement réglé, un sommeil
          réparateur et des micro-mouvements réguliers.
        </p>
        <h2>Ce que vous trouverez sur le site</h2>
        <ul>
          <li>
            Des <strong>guides pas à pas</strong> classés par thématique
            (Bureau, Sommeil, Sport, Équipement).
          </li>
          <li>
            Un{" "}
            <Link href="/diagnostic-posture">
              diagnostic posture gratuit
            </Link>{" "}
            en 5 questions générant une routine d&apos;étirements sur-mesure.
          </li>
          <li>
            Une <strong>lettre hebdomadaire</strong> concise avec un conseil
            ergonomique directement applicable.
          </li>
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/diagnostic-posture"
          className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sage-700"
        >
          <span>Tester le diagnostic posture</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink-900 hover:bg-sage-50"
        >
          <span>Parcourir les articles</span>
        </Link>
      </div>

      <div className="mt-16">
        <NewsletterForm source="a-propos" compact />
      </div>
    </div>
  );
}
