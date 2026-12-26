"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/config";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-ink-900"
          aria-label={`${SITE_CONFIG.name} — Retour à l'accueil`}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-600 text-white shadow-xs transition-colors group-hover:bg-sage-700"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="5.5" r="2" />
              <path d="M12 9.5v5.5" />
              <path d="M8.5 11.5c1.2-.8 2.3-1.2 3.5-1.2s2.3.4 3.5 1.2" />
              <path d="M9.5 19.5c.8-2 1.6-3.5 2.5-4.5.9 1 1.7 2.5 2.5 4.5" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink-900">
            Aura<span className="text-sage-600">Posture</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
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
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sage-100 text-sage-900"
                    : "text-ink-700 hover:bg-surface-soft hover:text-ink-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/diagnostic-posture"
            className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-sage-700"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Bilan gratuit</span>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-ink-700 hover:bg-surface-soft md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="menu-mobile"
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-border bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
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
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-sage-100 text-sage-900"
                      : "text-ink-700 hover:bg-surface-soft"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
