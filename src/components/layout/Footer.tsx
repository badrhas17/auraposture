import Link from "next/link";
import { CATEGORIES, SITE_CONFIG } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-charcoal/8 bg-sand/55">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex flex-col leading-none"
            >
              <span className="font-serif text-2xl font-medium tracking-tight text-charcoal">
                Aura<span className="italic text-sage-600">Posture</span>
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-warm-gray">
                Ergonomie &amp; Bien-être
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-warm-gray">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-warm-gray/90">
              Information santé : les contenus publiés sur AuraPosture ont une
              vocation éducative et préventive. Ils ne se substituent pas à
              l&apos;avis d&apos;un médecin ou d&apos;un kinésithérapeute.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Thématiques
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/blog?categorie=${category.slug}`}
                    className="transition-colors hover:text-sage-600"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Ressources &amp; Légal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              <li>
                <Link
                  href="/diagnostic-posture"
                  className="transition-colors hover:text-sage-600"
                >
                  Diagnostic posture gratuit
                </Link>
              </li>
              <li>
                <Link
                  href="/a-propos"
                  className="transition-colors hover:text-sage-600"
                >
                  À propos d&apos;AuraPosture
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-sage-600"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-de-confidentialite"
                  className="transition-colors hover:text-sage-600"
                >
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-charcoal/8 pt-6 text-xs text-warm-gray sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
          <p>Journal indépendant · Ergonomie, posture &amp; sérénité dorsale.</p>
        </div>
      </div>
    </footer>
  );
}
