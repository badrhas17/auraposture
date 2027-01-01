"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Info,
  Loader2,
  Printer,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Wind,
} from "lucide-react";
import type { PostureDiagnosticInput, PostureRoutine } from "@/lib/gemini";

const SITTING_OPTIONS: {
  value: PostureDiagnosticInput["sittingHours"];
  label: string;
  hint: string;
}[] = [
  { value: "under-4h", label: "Under 4 hours", hint: "Mostly active or mobile day" },
  { value: "4-6h", label: "4 to 6 hours", hint: "Mixed desk work and movement" },
  { value: "6-8h", label: "6 to 8 hours", hint: "Standard full-time screen day" },
  { value: "over-8h", label: "Over 8 hours", hint: "Extended sitting (work + evenings)" },
];

const PAIN_OPTIONS: {
  value: PostureDiagnosticInput["painAreas"][number];
  label: string;
  hint: string;
}[] = [
  { value: "neck-cervical", label: "Neck & cervical spine", hint: "Stiffness, forward-head posture" },
  { value: "shoulders-traps", label: "Shoulders & upper traps", hint: "Tightness or knots across the upper back" },
  { value: "upper-back", label: "Mid & upper back", hint: "Rounded shoulders, fatigue between shoulder blades" },
  { value: "lower-back", label: "Lower back (lumbar)", hint: "Aching or stiffness late in the day" },
  { value: "wrists-forearms", label: "Wrists & forearms", hint: "Typing or mouse fatigue" },
  { value: "prevention", label: "No major pain", hint: "Focused on preventive mobility" },
];

const WORKSTATION_OPTIONS: {
  value: PostureDiagnosticInput["workstation"];
  label: string;
  hint: string;
}[] = [
  { value: "laptop-only", label: "Laptop directly on desk", hint: "No stand or external keyboard" },
  { value: "external-monitor-standard-chair", label: "External monitor + standard chair", hint: "Basic desk with limited adjustments" },
  { value: "ergonomic-sit-stand", label: "Ergonomic chair / sit-stand desk", hint: "Partially or fully ergonomic setup" },
  { value: "improvised-setup", label: "Improvised setup", hint: "Dining table, sofa, or working on the go" },
];

const ACTIVITY_OPTIONS: {
  value: PostureDiagnosticInput["activityLevel"];
  label: string;
  hint: string;
}[] = [
  { value: "sedentary", label: "Low activity", hint: "Less than 1 workout session per week" },
  { value: "moderate", label: "Moderate", hint: "1–2 sessions per week (walking, mobility, light training)" },
  { value: "regular", label: "Regular", hint: "3 or more sessions per week" },
];

const TIMING_OPTIONS: {
  value: PostureDiagnosticInput["painTiming"];
  label: string;
  hint: string;
}[] = [
  { value: "morning", label: "First thing in the morning", hint: "Overnight stiffness or pillow/mattress misalignment" },
  { value: "midday", label: "By midday at work", hint: "Tension builds early in the workday" },
  { value: "end-of-day", label: "At the end of the day", hint: "Cumulative fatigue from hours of sitting" },
  { value: "prevention", label: "No specific timing", hint: "Looking for a steady daily routine" },
];

const TOTAL_STEPS = 5;

export function PostureDiagnosticForm() {
  const legendRef = useRef<HTMLLegendElement>(null);
  const [step, setStep] = useState(1);
  const [sittingHours, setSittingHours] =
    useState<PostureDiagnosticInput["sittingHours"]>("6-8h");
  const [painAreas, setPainAreas] =
    useState<PostureDiagnosticInput["painAreas"]>(["neck-cervical"]);
  const [workstation, setWorkstation] =
    useState<PostureDiagnosticInput["workstation"]>("laptop-only");
  const [activityLevel, setActivityLevel] =
    useState<PostureDiagnosticInput["activityLevel"]>("moderate");
  const [painTiming, setPainTiming] =
    useState<PostureDiagnosticInput["painTiming"]>("end-of-day");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    routine: PostureRoutine;
    source: "gemini" | "demo";
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function goToStep(nextStep: number) {
    setStep(nextStep);
    requestAnimationFrame(() => {
      legendRef.current?.focus();
    });
  }

  function togglePainArea(value: PostureDiagnosticInput["painAreas"][number]) {
    setPainAreas((prev) => {
      if (value === "prevention") {
        return ["prevention"];
      }
      const withoutPrevention = prev.filter((item) => item !== "prevention");
      if (withoutPrevention.includes(value)) {
        const next = withoutPrevention.filter((item) => item !== value);
        return next.length > 0 ? next : ["prevention"];
      }
      return [...withoutPrevention, value];
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < TOTAL_STEPS) {
      goToStep(step + 1);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/posture-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sittingHours,
          painAreas,
          workstation,
          activityLevel,
          painTiming,
        }),
      });

      const data = (await response.json()) as {
        routine?: PostureRoutine;
        source?: "gemini" | "demo";
        error?: string;
      };

      if (!response.ok || !data.routine) {
        setError(data.error || "Unable to generate your routine. Please try again.");
        return;
      }

      setResult({
        routine: data.routine,
        source: data.source || "gemini",
      });
    } catch {
      setError("Network error while reaching the server. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyRoutine() {
    if (!result) return;
    const { routine } = result;
    const text = [
      `AuraPostura — ${routine.postureProfile}`,
      routine.summary,
      "",
      "STRETCHING ROUTINE:",
      ...routine.exercises.map(
        (ex, i) =>
          `${i + 1}. ${ex.name} (${ex.duration} · ${ex.targetArea})\n   - ${ex.steps.join("\n   - ")}\n   Breathing: ${ex.breathingTip}`
      ),
      "",
      "ERGONOMIC WORKSTATION ADJUSTMENTS:",
      ...routine.ergonomicAdjustments.map((adj) => `- ${adj}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  }

  function resetDiagnostic() {
    setResult(null);
    setError(null);
    goToStep(1);
  }

  if (result) {
    const { routine, source } = result;
    return (
      <div className="space-y-8" aria-live="polite">
        {source === "demo" ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-sage-200 bg-sage-50 p-4 text-xs leading-relaxed text-sage-900"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
            <p>
              <strong>Local preview mode:</strong> this routine was generated by the local fallback
              because <code>GEMINI_API_KEY</code> is not set in <code>.env.local</code>. Add your
              Google AI Studio key to enable live Gemini generation.
            </p>
          </div>
        ) : null}

        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-800">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{routine.postureProfile}</span>
              </span>
              <span className="rounded-full border border-charcoal/10 bg-sand/70 px-3 py-1 text-xs font-medium text-charcoal">
                Priority: {routine.vigilanceLevel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-charcoal/10 bg-sand/70 px-3 py-1 text-xs font-medium text-charcoal">
                <Clock className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                {routine.estimatedDurationMinutes} min / session
              </span>
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopyRoutine}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-charcoal/12 bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal hover:bg-sand/70"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-charcoal/12 bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal hover:bg-sand/70"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>
          </div>

          <p className="mt-5 text-base leading-relaxed text-charcoal/85">
            {routine.summary}
          </p>
        </div>

        <section aria-labelledby="routine-exercises-heading">
          <h2
            id="routine-exercises-heading"
            className="font-serif text-3xl font-medium text-charcoal"
          >
            Your personalized stretching routine
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {routine.exercises.map((exercise, index) => (
              <article
                key={`${exercise.name}-${index}`}
                className="glass-card flex flex-col rounded-3xl p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-600">
                    Exercise {index + 1} · {exercise.targetArea}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-charcoal">
                    {exercise.name}
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs text-warm-gray">
                  <span className="rounded-full bg-sand/80 px-3 py-1 font-medium text-charcoal">
                    Duration: {exercise.duration}
                  </span>
                  <span className="rounded-full bg-sand/80 px-3 py-1 font-medium text-charcoal">
                    Frequency: {exercise.frequency}
                  </span>
                </div>

                <ol className="mt-4 flex-1 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-charcoal/85">
                  {exercise.steps.map((stepText, stepIdx) => (
                    <li key={stepIdx}>{stepText}</li>
                  ))}
                </ol>

                <div className="mt-4 flex items-start gap-2 rounded-2xl bg-sage-50 p-3.5 text-xs leading-relaxed text-sage-900">
                  <Wind className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                  <span>
                    <strong>Breathing cue:</strong> {exercise.breathingTip}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="workstation-adjustments-heading"
          className="rounded-3xl border border-sage-500/20 bg-sand/70 p-6 sm:p-8"
        >
          <h2
            id="workstation-adjustments-heading"
            className="font-serif text-2xl font-medium text-charcoal"
          >
            3 immediate workstation adjustments
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal/85">
            {routine.ergonomicAdjustments.map((adjustment, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xs font-bold text-alabaster">
                  {idx + 1}
                </span>
                <span>{adjustment}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="glass-card flex items-start gap-3 rounded-2xl p-5 text-xs leading-relaxed text-warm-gray">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-sage-600" aria-hidden="true" />
          <p>{routine.medicalDisclaimer}</p>
        </div>

        <div className="flex justify-center print:hidden">
          <button
            type="button"
            onClick={resetDiagnostic}
            className="btn-secondary min-h-12"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Start a new posture check</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action="/api/posture-check"
      method="POST"
      onSubmit={handleSubmit}
      className="glass-card rounded-[2rem] p-6 sm:p-10"
    >
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-warm-gray">
          <span>
            Question {step} of {TOTAL_STEPS}
          </span>
          <span className="text-sage-600">{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
        <progress
          value={step}
          max={TOTAL_STEPS}
          aria-label={`Step ${step} of ${TOTAL_STEPS}`}
          className="sr-only"
        />
        <div
          aria-hidden="true"
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sage-100"
        >
          <div
            className="h-full rounded-full bg-sage-600 transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-serif text-2xl font-medium text-charcoal focus:outline-none sm:text-3xl"
          >
            How many hours do you spend sitting on an average day?
          </legend>
          <p className="mt-1.5 text-sm text-warm-gray">
            Include desk work, commuting, and seated screen time in the evening.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {SITTING_OPTIONS.map((option) => {
              const selected = sittingHours === option.value;
              return (
                <label
                  key={option.value}
                  className={`block min-h-16 cursor-pointer rounded-2xl border p-4 transition-all has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sage-600 ${
                    selected
                      ? "border-sage-600 bg-sage-50 ring-1 ring-sage-600"
                      : "border-charcoal/10 bg-white/80 hover:border-sage-500/40 hover:bg-sand/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="sittingHours"
                    value={option.value}
                    checked={selected}
                    onChange={() => setSittingHours(option.value)}
                    className="sr-only"
                  />
                  <span className="block font-sans text-sm font-semibold text-charcoal">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-warm-gray">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Step 2 */}
      {step === 2 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-serif text-2xl font-medium text-charcoal focus:outline-none sm:text-3xl"
          >
            Which areas feel tight, stiff, or fatigued?
          </legend>
          <p className="mt-1.5 text-sm text-warm-gray">
            Select all that apply, or choose preventive care if you have no current pain.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {PAIN_OPTIONS.map((option) => {
              const selected = painAreas.includes(option.value);
              return (
                <label
                  key={option.value}
                  className={`flex min-h-16 cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 transition-all has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sage-600 ${
                    selected
                      ? "border-sage-600 bg-sage-50 ring-1 ring-sage-600"
                      : "border-charcoal/10 bg-white/80 hover:border-sage-500/40 hover:bg-sand/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    name="painAreas"
                    value={option.value}
                    checked={selected}
                    onChange={() => togglePainArea(option.value)}
                    className="sr-only"
                  />
                  <div>
                    <span className="block font-sans text-sm font-semibold text-charcoal">
                      {option.label}
                    </span>
                    <span className="mt-1 block text-xs text-warm-gray">{option.hint}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      selected
                        ? "border-sage-600 bg-sage-600 text-white"
                        : "border-charcoal/20 bg-white"
                    }`}
                  >
                    {selected ? <Check className="h-3.5 w-3.5" /> : null}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Step 3 */}
      {step === 3 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-serif text-2xl font-medium text-charcoal focus:outline-none sm:text-3xl"
          >
            What does your primary workstation look like?
          </legend>
          <p className="mt-1.5 text-sm text-warm-gray">
            This lets us tailor ergonomic adjustments to the gear you actually use.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {WORKSTATION_OPTIONS.map((option) => {
              const selected = workstation === option.value;
              return (
                <label
                  key={option.value}
                  className={`block min-h-16 cursor-pointer rounded-2xl border p-4 transition-all has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sage-600 ${
                    selected
                      ? "border-sage-600 bg-sage-50 ring-1 ring-sage-600"
                      : "border-charcoal/10 bg-white/80 hover:border-sage-500/40 hover:bg-sand/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="workstation"
                    value={option.value}
                    checked={selected}
                    onChange={() => setWorkstation(option.value)}
                    className="sr-only"
                  />
                  <span className="block font-sans text-sm font-semibold text-charcoal">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-warm-gray">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Step 4 */}
      {step === 4 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-serif text-2xl font-medium text-charcoal focus:outline-none sm:text-3xl"
          >
            How active are you during a typical week?
          </legend>
          <p className="mt-1.5 text-sm text-warm-gray">
            Any regular movement counts: brisk walking, strength training, yoga, swimming, or cycling.
          </p>
          <div className="mt-6 grid gap-3">
            {ACTIVITY_OPTIONS.map((option) => {
              const selected = activityLevel === option.value;
              return (
                <label
                  key={option.value}
                  className={`block min-h-16 cursor-pointer rounded-2xl border p-4 transition-all has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sage-600 ${
                    selected
                      ? "border-sage-600 bg-sage-50 ring-1 ring-sage-600"
                      : "border-charcoal/10 bg-white/80 hover:border-sage-500/40 hover:bg-sand/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="activityLevel"
                    value={option.value}
                    checked={selected}
                    onChange={() => setActivityLevel(option.value)}
                    className="sr-only"
                  />
                  <span className="block font-sans text-sm font-semibold text-charcoal">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-warm-gray">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Step 5 */}
      {step === 5 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-serif text-2xl font-medium text-charcoal focus:outline-none sm:text-3xl"
          >
            When do you notice discomfort the most?
          </legend>
          <p className="mt-1.5 text-sm text-warm-gray">
            Final question before we generate your personalized stretching routine.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {TIMING_OPTIONS.map((option) => {
              const selected = painTiming === option.value;
              return (
                <label
                  key={option.value}
                  className={`block min-h-16 cursor-pointer rounded-2xl border p-4 transition-all has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sage-600 ${
                    selected
                      ? "border-sage-600 bg-sage-50 ring-1 ring-sage-600"
                      : "border-charcoal/10 bg-white/80 hover:border-sage-500/40 hover:bg-sand/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="painTiming"
                    value={option.value}
                    checked={selected}
                    onChange={() => setPainTiming(option.value)}
                    className="sr-only"
                  />
                  <span className="block font-sans text-sm font-semibold text-charcoal">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-warm-gray">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-charcoal/8 pt-6">
        <button
          type="button"
          onClick={() => goToStep(Math.max(1, step - 1))}
          disabled={step === 1 || loading}
          className="btn-secondary min-h-12 px-5 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        {step < TOTAL_STEPS ? (
          <button type="submit" className="btn-primary min-h-12 px-6">
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading}
            className="btn-primary min-h-12 px-6 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Building your routine...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Generate my personalized routine</span>
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
