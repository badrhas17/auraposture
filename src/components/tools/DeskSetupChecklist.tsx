"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Printer,
  RotateCcw,
  Ruler,
  Sparkles,
} from "lucide-react";

interface ChecklistItem {
  id: string;
  group: "Chair & Feet" | "Arms & Input" | "Screen & Lighting" | "Movement";
  label: string;
  quickFix: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "feet-flat",
    group: "Chair & Feet",
    label: "Both feet rest flat on the floor (or on a solid footrest) with knees at 90°–105°.",
    quickFix: "Lower your chair or add a sturdy footrest so your legs never dangle.",
  },
  {
    id: "seat-depth",
    group: "Chair & Feet",
    label: "There is a 2–3 finger gap between the front edge of the seat and the back of my knees.",
    quickFix: "Slide the seat pan slightly back (or add a thin back cushion) to relieve pressure behind your knees.",
  },
  {
    id: "lumbar-support",
    group: "Chair & Feet",
    label: "My lower back rests gently against the chair's lumbar curve.",
    quickFix: "Sit all the way back in the seat and align the lumbar pad at belt-line height.",
  },
  {
    id: "relaxed-shoulders",
    group: "Arms & Input",
    label: "My shoulders stay dropped and relaxed while typing—no shrugging toward my ears.",
    quickFix: "Adjust chair or desk height so your forearms glide horizontally onto the keyboard.",
  },
  {
    id: "neutral-wrists",
    group: "Arms & Input",
    label: "My keyboard lies flat (back legs folded down) and my wrists stay straight, not bent upward.",
    quickFix: "Fold down the little keyboard kickstands and keep your mouse right next to the keyboard.",
  },
  {
    id: "screen-height",
    group: "Screen & Lighting",
    label: "The top edge of my primary screen sits roughly at eye level.",
    quickFix: "Raise your monitor on an arm or prop your laptop on a stand (or two sturdy books) with an external keyboard.",
  },
  {
    id: "screen-distance",
    group: "Screen & Lighting",
    label: "My screen sits centered directly in front of me, roughly an arm's length (20–28 in) away.",
    quickFix: "Center your primary display and bump up OS zoom/text size instead of leaning your chin forward.",
  },
  {
    id: "glare-control",
    group: "Screen & Lighting",
    label: "My desk is positioned perpendicular to windows with no harsh glare on the screen.",
    quickFix: "Angle your desk 90° from bright windows and add a warm side lamp to soften contrast.",
  },
  {
    id: "reach-zones",
    group: "Movement",
    label: "Everyday items (mouse, notebook, water) sit within easy reach without twisting my torso.",
    quickFix: "Keep keyboard/mouse in your close 14-inch zone and stand up for items farther away.",
  },
  {
    id: "micro-breaks",
    group: "Movement",
    label: "I change posture or stand up for 1–2 minutes at least once every hour.",
    quickFix: "Anchor a 60-second stand-and-stretch break to finishing a meeting, sending a big email, or refilling water.",
  },
];

const GROUPS: ChecklistItem["group"][] = [
  "Chair & Feet",
  "Arms & Input",
  "Screen & Lighting",
  "Movement",
];

const STORAGE_KEY = "aurapostura:desk-checklist:v1";

export function DeskSetupChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds, hydrated]);

  function toggleItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const score = Math.round((checkedIds.length / CHECKLIST_ITEMS.length) * 100);
  const unchecked = CHECKLIST_ITEMS.filter((item) => !checkedIds.includes(item.id));

  const verdict =
    score >= 80
      ? {
          label: "Dialed in",
          message:
            "Great foundation! Keep prioritizing movement and subtle posture shifts throughout your day.",
        }
      : score >= 50
        ? {
            label: "Solid foundation",
            message:
              "You already have key basics in place. Tackling 1 or 2 unchecked items below will noticeably cut afternoon fatigue.",
          }
        : {
            label: "High-impact upgrades available",
            message:
              "Start with just one quick win tonight—usually screen height or feet support—and build from there.",
          };

  return (
    <div className="space-y-8">
      {/* Live Score Banner */}
      <div className="glass-card rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
              Your ergonomic desk score
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-serif text-5xl font-medium text-charcoal">
                {score}%
              </span>
              <span className="rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-800">
                {verdict.label}
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm text-warm-gray">
              {verdict.message}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-secondary"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              disabled={checkedIds.length === 0}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-charcoal/12 bg-white px-4 py-2 text-xs font-medium text-charcoal hover:bg-sand/70 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-sage-100"
        >
          <div
            className="h-full rounded-full bg-sage-600 transition-all duration-300"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Checklist Groups */}
      <div className="grid gap-6 md:grid-cols-2">
        {GROUPS.map((group) => {
          const items = CHECKLIST_ITEMS.filter((item) => item.group === group);
          return (
            <section
              key={group}
              className="glass-card rounded-3xl p-6"
              aria-label={group}
            >
              <h2 className="font-serif text-2xl font-medium text-charcoal">
                {group}
              </h2>
              <ul className="mt-4 space-y-3">
                {items.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-transparent p-2.5 transition-colors hover:border-sage-500/20 hover:bg-sand/40">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleItem(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isChecked
                              ? "border-sage-600 bg-sage-600 text-white"
                              : "border-charcoal/25 bg-white"
                          }`}
                        >
                          {isChecked ? <Check className="h-3.5 w-3.5" /> : null}
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            isChecked
                              ? "text-warm-gray line-through"
                              : "text-charcoal/90"
                          }`}
                        >
                          {item.label}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Priority Quick Fixes for Unchecked Items */}
      {unchecked.length > 0 ? (
        <section className="rounded-3xl border border-sage-500/25 bg-sand/70 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium text-charcoal">
            Your next quick wins ({unchecked.length} remaining)
          </h2>
          <p className="mt-1 text-sm text-warm-gray">
            Focus on just 1 or 2 of these adjustments this week rather than trying to fix everything at once.
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-charcoal/85">
            {unchecked.slice(0, 4).map((item, idx) => (
              <li key={item.id} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xs font-bold text-alabaster">
                  {idx + 1}
                </span>
                <span>{item.quickFix}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Next Tools CTA */}
      <div className="flex flex-wrap justify-center gap-3 print:hidden">
        <Link href="/desk-calculator" className="btn-secondary">
          <Ruler className="h-4 w-4" aria-hidden="true" />
          <span>Calculate Exact Desk Heights</span>
        </Link>
        <Link href="/posture-check" className="btn-primary">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Get Your Personalized Stretch Routine</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
