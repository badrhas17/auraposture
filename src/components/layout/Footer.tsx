import Link from "next/link";
import { CATEGORIES, SITE_CONFIG } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-charcoal/8 bg-sand/55">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-2xl font-medium tracking-tight text-charcoal">
                Aura<span className="italic text-sage-600">Postura</span>
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-warm-gray">
                Ergonomics &amp; Well-Being
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-warm-gray">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-warm-gray/90">
              Health notice: content published on AuraPostura is for educational
              and preventive wellness purposes only and does not substitute for
              professional medical advice or physical therapy.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Topics
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/blog/category/${category.slug}`}
                    className="transition-colors hover:text-sage-600"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/start-here"
                  className="transition-colors hover:text-sage-600"
                >
                  Start Here Roadmap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Free Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              <li>
                <Link
                  href="/posture-check"
                  className="transition-colors hover:text-sage-600"
                >
                  AI Posture Check
                </Link>
              </li>
              <li>
                <Link
                  href="/desk-calculator"
                  className="transition-colors hover:text-sage-600"
                >
                  Desk Height Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/desk-checklist"
                  className="transition-colors hover:text-sage-600"
                >
                  10-Point Desk Checklist
                </Link>
              </li>
              <li>
                <a
                  href="/feed.xml"
                  className="transition-colors hover:text-sage-600"
                >
                  RSS Feed
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Publication
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-sage-600"
                >
                  About AuraPostura
                </Link>
              </li>
              <li>
                <Link
                  href="/legal-notice"
                  className="transition-colors hover:text-sage-600"
                >
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-sage-600"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-charcoal/8 pt-6 text-xs text-warm-gray sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Independent journal · Ergonomics, posture &amp; spinal calm.</p>
        </div>
      </div>
    </footer>
  );
}
