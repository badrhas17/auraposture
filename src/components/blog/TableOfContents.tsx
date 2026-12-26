"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import type { TocHeading } from "@/lib/posts";

interface TableOfContentsProps {
  headings: TocHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-96px 0px -70% 0px",
        threshold: 0.1,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <>
      {/* Sommaire mobile pliable natif (<details>) */}
      <details className="mb-8 rounded-2xl border border-border bg-surface p-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 font-display text-sm font-semibold text-ink-900">
          <List className="h-4 w-4 text-sage-600" aria-hidden="true" />
          <span>Sommaire de l&apos;article</span>
        </summary>
        <nav aria-label="Sommaire de l'article" className="mt-3 border-t border-border pt-3">
          <ul className="space-y-2 text-sm">
            {headings.map((heading) => (
              <li
                key={heading.id}
                className={heading.level === 3 ? "pl-4" : undefined}
              >
                <a
                  href={`#${heading.id}`}
                  className="block text-ink-700 transition-colors hover:text-sage-700"
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      {/* Sommaire desktop collant */}
      <aside className="hidden lg:block" aria-label="Sommaire de l'article">
        <div className="sticky top-24 rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-sage-700">
            <List className="h-4 w-4" aria-hidden="true" />
            <span>Sommaire</span>
          </div>
          <nav className="mt-4">
            <ul className="space-y-2 border-l border-border text-sm">
              {headings.map((heading) => {
                const isActive = activeId === heading.id;
                return (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`block border-l-2 -ml-px py-1 transition-colors ${
                        heading.level === 3 ? "pl-6 text-xs" : "pl-3.5"
                      } ${
                        isActive
                          ? "border-sage-600 font-semibold text-sage-700"
                          : "border-transparent text-ink-500 hover:border-sage-200 hover:text-ink-900"
                      }`}
                    >
                      {heading.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
