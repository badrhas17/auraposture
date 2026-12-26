import Link from "next/link";
import { CATEGORIES, SITE_CONFIG } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-border bg-surface-soft/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink-900"
            >
              <span>
                Aura<span className="text-sage-600">Posture</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ink-500">
              Information santé : les contenus publiés sur AuraPosture ont une
              vocation éducative et préventive. Ils ne se substituent pas à
              l&apos;avis d&apos;un médecin ou d&apos;un kinésithérapeute.
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-ink-900">
              Thématiques
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-700">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/blog?categorie=${category.slug}`}
                    className="transition-colors hover:text-sage-700"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-ink-900">
              Ressources & Légal
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-700">
              <li>
                <Link
                  href="/diagnostic-posture"
                  className="transition-colors hover:text-sage-700"
                >
                  Diagnostic posture gratuit
                </Link>
              </li>
              <li>
                <Link
                  href="/a-propos"
                  className="transition-colors hover:text-sage-700"
                >
                  À propos d&apos;AuraPosture
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-sage-700"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-de-confidentialite"
                  className="transition-colors hover:text-sage-700"
                >
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
          <p>Conçu pour la clarté, la vitesse et le bien-être dorsal.</p>
        </div>
      </div>
    </footer>
  );
}
