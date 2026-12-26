import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et gestion des cookies d'AuraPosture (RGPD, Google Analytics 4, Google AdSense, Gemini API et Cloud Firestore).",
  alternates: {
    canonical: "/politique-de-confidentialite",
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Politique de confidentialité" },
        ]}
      />

      <h1 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">
        Politique de confidentialité
      </h1>
      <p className="mt-2 text-sm text-ink-500">
        Dernière mise à jour : décembre 2026
      </p>

      <div className="prose prose-auraposture mt-8 max-w-none">
        <p>
          La présente politique de confidentialité explique comment{" "}
          <strong>{SITE_CONFIG.name}</strong> collecte, utilise et protège vos
          données personnelles conformément au Règlement Général sur la
          Protection des Données (RGPD) et aux exigences des partenaires
          publicitaires et analytiques Google.
        </p>

        <h2>1. Données collectées et finalités</h2>
        <ul>
          <li>
            <strong>Newsletter :</strong> lorsque vous vous inscrivez
            volontairement, nous enregistrons votre adresse e-mail dans notre
            base sécurisée Google Cloud Firestore afin de vous envoyer nos
            guides hebdomadaires. Vous pouvez vous désinscrire à tout moment.
          </li>
          <li>
            <strong>Outil « Diagnostic Posture » :</strong> vos réponses aux 5
            questions ergonomiques (temps assis, zones de tension générales,
            type de matériel) sont transmises de manière sécurisée côté serveur
            à l&apos;API Google Gemini afin de générer votre routine
            d&apos;étirements. Aucune donnée nominative (nom, e-mail, numéro de
            sécurité sociale) n&apos;est demandée ni associée à ce bilan.
          </li>
          <li>
            <strong>Mesure d&apos;audience :</strong> sous réserve de vos choix
            de consentement, nous pouvons utiliser Google Analytics 4 (GA4) et
            Google Tag Manager pour mesurer de manière agrégée la fréquentation
            et améliorer la qualité éditoriale du blog.
          </li>
        </ul>

        <h2>2. Publicité et cookies Google AdSense</h2>
        <p>
          AuraPosture peut diffuser des annonces publicitaires via{" "}
          <strong>Google AdSense</strong> afin de financer la création de
          contenus gratuits.
        </p>
        <ul>
          <li>
            Des fournisseurs tiers, y compris <strong>Google</strong>, utilisent
            des cookies pour diffuser des annonces en fonction des visites
            antérieures d&apos;un internaute sur ce site web ou sur d&apos;autres
            sites.
          </li>
          <li>
            Grâce aux cookies publicitaires, Google et ses partenaires adaptent
            les annonces diffusées en fonction de votre navigation sur Internet.
          </li>
          <li>
            Vous pouvez désactiver la personnalisation des annonces à tout
            moment depuis les{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Paramètres des annonces Google
            </a>{" "}
            ou via{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aboutads.info
            </a>
            .
          </li>
          <li>
            Pour en savoir plus sur la manière dont Google utilise les données
            lorsque vous consultez des sites partenaires, consultez la page{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              Règles de confidentialité et conditions d&apos;utilisation de
              Google
            </a>
            .
          </li>
        </ul>

        <h2>3. Conservation et sécurité des données</h2>
        <p>
          Les données de la newsletter sont conservées tant que votre abonnement
          est actif, puis supprimées sous 30 jours après désinscription. Le site
          est servi en HTTPS via l&apos;infrastructure sécurisée{" "}
          <strong>Vercel</strong> et, lorsque la persistance est activée, les
          données sont stockées dans <strong>Google Cloud Firestore</strong> avec
          accès strictement restreint côté serveur.
        </p>

        <h2>4. Vos droits (RGPD)</h2>
        <p>
          Conformément à la réglementation européenne, vous disposez d&apos;un
          droit d&apos;accès, de rectification, d&apos;effacement, de limitation
          et d&apos;opposition concernant vos données personnelles. Pour exercer
          ces droits, écrivez-nous à{" "}
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>. Vous
          pouvez également introduire une réclamation auprès de la CNIL
          (cnil.fr).
        </p>
      </div>
    </div>
  );
}
