import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site AuraPosture : éditeur, hébergement Vercel, propriété intellectuelle et clause de non-substitution médicale.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Mentions légales" },
        ]}
      />

      <h1 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">
        Mentions légales
      </h1>
      <p className="mt-2 text-sm text-ink-500">
        Dernière mise à jour : décembre 2026
      </p>

      <div className="prose prose-auraposture mt-8 max-w-none">
        <h2>1. Éditeur du site</h2>
        <p>
          Le site <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}) est un
          blog indépendant d&apos;information consacré à l&apos;ergonomie, à la
          posture au quotidien et au bien-être dorsal.
        </p>
        <ul>
          <li>
            <strong>Nom du média :</strong> {SITE_CONFIG.name}
          </li>
          <li>
            <strong>Contact éditorial :</strong>{" "}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          </li>
          <li>
            <strong>Directeur de la publication :</strong> L&apos;équipe
            éditoriale AuraPosture (à compléter avec votre identité légale ou
            raison sociale avant la mise en production).
          </li>
        </ul>

        <h2>2. Hébergement</h2>
        <p>
          Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca
          Ave #4133, Covina, CA 91723, États-Unis (
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            vercel.com
          </a>
          ).
        </p>

        <h2>3. Avertissement santé et responsabilité</h2>
        <p>
          Les articles, fiches pratiques et routines générées par l&apos;outil{" "}
          <em>Diagnostic Posture</em> sont fournis à titre strictement
          informatif, éducatif et préventif. Ils ne constituent en aucun cas un
          avis médical, un diagnostic clinique ou une prescription de soins.
        </p>
        <p>
          En cas de douleur aiguë, chronique, nocturne, d&apos;engourdissement,
          de traumatisme récent ou de pathologie rachidienne connue, consultez
          impérativement un médecin, un kinésithérapeute ou un professionnel de
          santé qualifié avant d&apos;entreprendre des exercices.
        </p>

        <h2>4. Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des textes, illustrations, schémas, logos et éléments
          graphiques présents sur AuraPosture sont protégés par le droit
          d&apos;auteur. Toute reproduction totale ou partielle sans
          autorisation écrite préalable est interdite.
        </p>

        <h2>5. Liens externes et monétisation</h2>
        <p>
          Le site peut contenir des liens vers des sites tiers ainsi que des
          espaces publicitaires (notamment via Google AdSense). AuraPosture
          n&apos;exerce aucun contrôle sur le contenu des sites externes et
          décline toute responsabilité quant aux informations qui y figurent.
        </p>
      </div>
    </div>
  );
}
