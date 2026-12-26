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
      <details className="glass-card mb-8 rounded-2xl p-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
          <List className="h-4 w-4" aria-hidden="true" />
          <span>Sommaire de l&apos;article</span>
        </summary>
        <nav aria-label="Sommaire de l'article" className="mt-3 border-t border-charcoal/8 pt-3">
          <ul className="space-y-2 text-sm">
            {headings.map((heading) => (
              <li
                key={heading.id}
                className={heading.level === 3 ? "pl-4" : undefined}
              >
                <a
                  href={`#${heading.id}`}
                  className="block text-charcoal/80 transition-colors hover:text-sage-600"
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      <aside className="hidden lg:block" aria-label="Sommaire de l'article">
        <div className="glass-card sticky top-24 rounded-3xl p-6">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-600">
            <List className="h-4 w-4" aria-hidden="true" />
            <span>Dans cet article</span>
          </div>
          <nav className="mt-4">
            <ul className="space-y-2 border-l border-charcoal/10 text-sm">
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
                          ? "border-sage-600 font-medium text-sage-600"
                          : "border-transparent text-warm-gray hover:border-sage-500/40 hover:text-charcoal"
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
