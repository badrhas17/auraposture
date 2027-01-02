"use client";

import { useState } from "react";
import { Check, CheckSquare } from "lucide-react";

export function ActionChecklist({
  title = "Quick action checklist",
  items,
}: {
  title?: string;
  items: string[];
}) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const completedCount = Object.values(checked).filter(Boolean).length;

  function toggle(index: number) {
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  return (
    <aside
      aria-label={title}
      className="not-prose glass-card my-8 rounded-3xl p-6 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
          <CheckSquare className="h-4 w-4" aria-hidden="true" />
          <span>{title}</span>
        </div>
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-charcoal">
          {completedCount} / {items.length} done
        </span>
      </div>

      <ul className="mt-4 space-y-2.5">
        {items.map((item, idx) => {
          const isDone = Boolean(checked[idx]);
          return (
            <li key={idx}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-sand/50">
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggle(idx)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isDone
                      ? "border-sage-600 bg-sage-600 text-white"
                      : "border-charcoal/25 bg-white"
                  }`}
                >
                  {isDone ? <Check className="h-3.5 w-3.5" /> : null}
                </span>
                <span
                  className={`text-sm leading-relaxed ${
                    isDone ? "text-warm-gray line-through" : "text-charcoal/90"
                  }`}
                >
                  {item}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
