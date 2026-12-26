"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/config";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/8 bg-alabaster/82 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex flex-col leading-none focus-visible:rounded-md"
          aria-label={`${SITE_CONFIG.name} — Retour à l'accueil`}
        >
          <span className="font-serif text-2xl font-medium tracking-tight text-charcoal transition-colors group-hover:text-sage-600 sm:text-[1.75rem]">
            Aura<span className="italic text-sage-600">Posture</span>
          </span>
          <span className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-warm-gray">
            Ergonomie &amp; Bien-être
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-sage-600"
                    : "text-charcoal/80 hover:text-sage-600"
                }`}
              >
                {link.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-[1.5px] rounded-full bg-sage-500"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <Link
            href="/diagnostic-posture"
            className="inline-flex items-center gap-2 rounded-full border border-sage-500/40 bg-white/75 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-sage-600 transition-all hover:border-sage-600 hover:bg-sage-600 hover:text-alabaster"
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            <span>Bilan gratuit</span>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white/75 text-charcoal transition-colors hover:bg-sand md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="menu-mobile"
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-charcoal/8 bg-alabaster/95 px-4 pb-6 pt-3 backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base transition-colors ${
                      isActive
                        ? "bg-sand font-medium text-sage-600"
                        : "text-charcoal/85 hover:bg-sand/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-charcoal/8 pt-4">
            <Link
              href="/diagnostic-posture"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full text-center"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Faire mon diagnostic posture</span>
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
