"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Armchair,
  CheckSquare,
  Monitor,
  Printer,
  Ruler,
  Sparkles,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

function cmToInches(cm: number): number {
  return cm / 2.54;
}

function formatMeasure(cm: number, unit: UnitSystem): string {
  if (unit === "metric") {
    return `${Math.round(cm)} cm`;
  }
  return `${cmToInches(cm).toFixed(1)} in`;
}

function formatRange(minCm: number, maxCm: number, unit: UnitSystem): string {
  if (unit === "metric") {
    return `${Math.round(minCm)}–${Math.round(maxCm)} cm`;
  }
  return `${cmToInches(minCm).toFixed(1)}–${cmToInches(maxCm).toFixed(1)} in`;
}

function cmToFeetAndInches(cm: number): { feet: number; inches: number } {
  const totalInches = Math.round(cm / 2.54);
  return {
    feet: Math.floor(totalInches / 12),
    inches: totalInches % 12,
  };
}

export function DeskHeightCalculator() {
  const [unit, setUnit] = useState<UnitSystem>("imperial");
  const [heightCm, setHeightCm] = useState<number>(173); // ~5'8"
  const [wearingShoes, setWearingShoes] = useState<boolean>(false);

  const feetInches = useMemo(() => cmToFeetAndInches(heightCm), [heightCm]);

  const metrics = useMemo(() => {
    const shoeOffset = wearingShoes ? 2.5 : 0;
    const effectiveH = heightCm + shoeOffset;

    // Standard anthropometric ergonomic ratios (BIFMA / ISO 9241)
    const seatHeight = effectiveH * 0.255;
    const seatedDeskHeight = effectiveH * 0.415;
    const standingDeskHeight = effectiveH * 0.625;
    const seatedEyeHeight = effectiveH * 0.695;
    const standingEyeHeight = effectiveH * 0.935;

    return {
      seatHeight,
      seatedDeskHeight,
      standingDeskHeight,
      seatedEyeHeight,
      standingEyeHeight,
      needsFootrestWarning: seatedDeskHeight < 71,
    };
  }, [heightCm, wearingShoes]);

  function handleFeetInchesChange(nextFeet: number, nextInches: number) {
    const totalInches = nextFeet * 12 + nextInches;
    const nextCm = Math.min(210, Math.max(145, Math.round(totalInches * 2.54)));
    setHeightCm(nextCm);
  }

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="glass-card rounded-[2rem] p-6 sm:p-8 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span>Your body height</span>
          </div>

          <div
            role="group"
            aria-label="Measurement units"
            className="inline-flex rounded-full border border-charcoal/12 bg-alabaster p-1"
          >
            <button
              type="button"
              aria-pressed={unit === "imperial"}
              onClick={() => setUnit("imperial")}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                unit === "imperial"
                  ? "bg-sage-600 text-alabaster"
                  : "text-charcoal/80 hover:text-charcoal"
              }`}
            >
              Feet / Inches
            </button>
            <button
              type="button"
              aria-pressed={unit === "metric"}
              onClick={() => setUnit("metric")}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                unit === "metric"
                  ? "bg-sage-600 text-alabaster"
                  : "text-charcoal/80 hover:text-charcoal"
              }`}
            >
              Centimeters
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="height-slider"
                className="text-sm font-medium text-charcoal"
              >
                Adjust your height
              </label>
              <span className="font-serif text-3xl font-medium text-sage-600">
                {unit === "metric"
                  ? `${heightCm} cm`
                  : `${feetInches.feet}′ ${feetInches.inches}″`}
              </span>
            </div>

            <input
              id="height-slider"
              type="range"
              min={145}
              max={210}
              step={1}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-sage-100 accent-sage-600"
            />
            <div className="mt-2 flex justify-between text-xs text-warm-gray">
              <span>{unit === "metric" ? "145 cm" : "4′ 9″"}</span>
              <span>{unit === "metric" ? "175 cm" : "5′ 9″"}</span>
              <span>{unit === "metric" ? "210 cm" : "6′ 11″"}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
            {unit === "imperial" ? (
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-warm-gray">
                  ft
                  <select
                    aria-label="Height in feet"
                    value={feetInches.feet}
                    onChange={(e) =>
                      handleFeetInchesChange(Number(e.target.value), feetInches.inches)
                    }
                    className="ml-1.5 min-h-11 rounded-xl border border-charcoal/12 bg-white px-3 text-sm font-semibold text-charcoal"
                  >
                    {[4, 5, 6].map((ft) => (
                      <option key={ft} value={ft}>
                        {ft}′
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-medium text-warm-gray">
                  in
                  <select
                    aria-label="Height in inches"
                    value={feetInches.inches}
                    onChange={(e) =>
                      handleFeetInchesChange(feetInches.feet, Number(e.target.value))
                    }
                    className="ml-1.5 min-h-11 rounded-xl border border-charcoal/12 bg-white px-3 text-sm font-semibold text-charcoal"
                  >
                    {Array.from({ length: 12 }, (_, i) => i).map((inch) => (
                      <option key={inch} value={inch}>
                        {inch}″
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : (
              <label className="flex items-center gap-2 text-xs font-medium text-warm-gray">
                <span>Exact cm</span>
                <input
                  type="number"
                  min={145}
                  max={210}
                  value={heightCm}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) {
                      setHeightCm(Math.min(210, Math.max(145, v)));
                    }
                  }}
                  className="min-h-11 w-24 rounded-xl border border-charcoal/12 bg-white px-3 text-sm font-semibold text-charcoal"
                />
              </label>
            )}

            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-charcoal/10 bg-white/80 px-3.5 text-xs font-medium text-charcoal">
              <input
                type="checkbox"
                checked={wearingShoes}
                onChange={(e) => setWearingShoes(e.target.checked)}
                className="h-4 w-4 accent-sage-600"
              />
              <span>Work wearing shoes</span>
            </label>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            <Armchair className="h-4 w-4" aria-hidden="true" />
            <span>Chair seat height</span>
          </div>
          <p className="mt-3 font-serif text-4xl font-medium text-charcoal">
            {formatMeasure(metrics.seatHeight, unit)}
          </p>
          <p className="mt-1 text-xs text-warm-gray">
            Recommended range: {formatRange(metrics.seatHeight - 1.5, metrics.seatHeight + 1.5, unit)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
            Measured from floor to top of seat cushion so feet stay flat and knees sit at 90°–100°.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span>Seated desk height</span>
          </div>
          <p className="mt-3 font-serif text-4xl font-medium text-charcoal">
            {formatMeasure(metrics.seatedDeskHeight, unit)}
          </p>
          <p className="mt-1 text-xs text-warm-gray">
            Recommended range: {formatRange(metrics.seatedDeskHeight - 2, metrics.seatedDeskHeight + 2, unit)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
            Surface height where your elbows bend at ~95° with relaxed, dropped shoulders.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            <Ruler className="h-4 w-4" aria-hidden="true" />
            <span>Standing desk height</span>
          </div>
          <p className="mt-3 font-serif text-4xl font-medium text-charcoal">
            {formatMeasure(metrics.standingDeskHeight, unit)}
          </p>
          <p className="mt-1 text-xs text-warm-gray">
            Recommended range: {formatRange(metrics.standingDeskHeight - 2, metrics.standingDeskHeight + 2, unit)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
            Ideal standing preset so your wrists stay straight without hunching or shrugging.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            <Monitor className="h-4 w-4" aria-hidden="true" />
            <span>Monitor top (seated)</span>
          </div>
          <p className="mt-3 font-serif text-4xl font-medium text-charcoal">
            {formatMeasure(metrics.seatedEyeHeight, unit)}
          </p>
          <p className="mt-1 text-xs text-warm-gray">From floor to top bezel of display</p>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
            Keeps your natural gaze angled gently downward (~10°–15°) toward the screen center.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            <Monitor className="h-4 w-4" aria-hidden="true" />
            <span>Monitor top (standing)</span>
          </div>
          <p className="mt-3 font-serif text-4xl font-medium text-charcoal">
            {formatMeasure(metrics.standingEyeHeight, unit)}
          </p>
          <p className="mt-1 text-xs text-warm-gray">From floor to top bezel of display</p>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
            If you wear progressive lenses, lower the monitor by {unit === "metric" ? "3–5 cm" : "1–2 in"}.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            <Monitor className="h-4 w-4" aria-hidden="true" />
            <span>Viewing distance</span>
          </div>
          <p className="mt-3 font-serif text-4xl font-medium text-charcoal">
            {unit === "metric" ? "50–70 cm" : "20–28 in"}
          </p>
          <p className="mt-1 text-xs text-warm-gray">Roughly one outstretched arm</p>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/80">
            Prevents leaning your chin forward to read small text. Increase OS font scaling if needed.
          </p>
        </div>
      </div>

      {/* Fixed-desk footnote if user's ideal seated desk is lower than standard 29" / 74cm desk */}
      {metrics.needsFootrestWarning ? (
        <div className="rounded-3xl border border-sage-500/25 bg-sage-50 p-6 text-sm leading-relaxed text-charcoal/90">
          <strong className="font-semibold text-sage-700">
            Working at a standard fixed-height desk ({unit === "metric" ? "73–75 cm" : "29–30 in"})?
          </strong>{" "}
          Since your ideal seated surface is slightly lower than most fixed desks,
          raise your chair until your forearms rest comfortably level with the
          desktop, then slide a{" "}
          <strong>{unit === "metric" ? "5–10 cm" : "2–4 in"} footrest</strong>{" "}
          under your feet so your thighs stay supported.
        </div>
      ) : null}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-charcoal/8 bg-sand/60 p-6 print:hidden">
        <div>
          <p className="font-serif text-xl font-medium text-charcoal">
            Ready to audit the rest of your workstation?
          </p>
          <p className="mt-1 text-xs text-warm-gray">
            Save these dimensions as a PDF or run our 10-point Desk Setup Checklist.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <Link href="/desk-checklist" className="btn-primary">
            <CheckSquare className="h-4 w-4" aria-hidden="true" />
            <span>Open 10-Point Checklist</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Subtle AI tool cross-link */}
      <div className="text-center text-xs text-warm-gray print:hidden">
        Already feeling neck or lower-back tightness?{" "}
        <Link
          href="/posture-check"
          className="inline-flex items-center gap-1 font-semibold text-sage-600 underline decoration-sage-500/40 underline-offset-4 hover:text-charcoal"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Try our free 5-question Posture Check
        </Link>
      </div>
    </div>
  );
}
