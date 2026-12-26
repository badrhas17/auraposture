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

const SITTING_OPTIONS: { value: PostureDiagnosticInput["sittingHours"]; label: string; hint: string }[] = [
  { value: "moins-4h", label: "Moins de 4 heures", hint: "Journée majoritairement mobile" },
  { value: "4-6h", label: "Entre 4 et 6 heures", hint: "Rythme mixte bureau / déplacements" },
  { value: "6-8h", label: "Entre 6 et 8 heures", hint: "Journée classique devant écran" },
  { value: "plus-8h", label: "Plus de 8 heures", hint: "Sédentarité prolongée (travail + loisirs)" },
];

const PAIN_OPTIONS: { value: PostureDiagnosticInput["painAreas"][number]; label: string; hint: string }[] = [
  { value: "nuque-cervicales", label: "Nuque & cervicales", hint: "Raideur, tête projetée vers l'avant" },
  { value: "epaules-trapezes", label: "Épaules & trapèzes", hint: "Tensions en haut du dos, nœuds musculaires" },
  { value: "haut-du-dos", label: "Milieu du dos (dorsales)", hint: "Dos voûté, fatigue entre les omoplates" },
  { value: "lombaires", label: "Bas du dos (lombaires)", hint: "Barre lombaire en fin de journée" },
  { value: "poignets-avant-bras", label: "Poignets & avant-bras", hint: "Fatigue clavier / souris" },
  { value: "prevention", label: "Aucune douleur marquée", hint: "Je souhaite surtout prévenir" },
];

const WORKSTATION_OPTIONS: { value: PostureDiagnosticInput["workstation"]; label: string; hint: string }[] = [
  { value: "laptop-seul", label: "Ordinateur portable seul", hint: "Posé directement sur le bureau sans support" },
  { value: "ecran-chaise-standard", label: "Écran externe + chaise standard", hint: "Poste classique peu réglable" },
  { value: "ergonomique-assis-debout", label: "Chaise ergonomique / assis-debout", hint: "Poste déjà partiellement équipé" },
  { value: "poste-improvise", label: "Poste improvisé", hint: "Table à manger, canapé ou nomade" },
];

const ACTIVITY_OPTIONS: { value: PostureDiagnosticInput["activityLevel"]; label: string; hint: string }[] = [
  { value: "sedentaire", label: "Peu actif", hint: "Moins d'une séance sportive par semaine" },
  { value: "modere", label: "Modéré", hint: "1 à 2 séances par semaine (marche, sport doux)" },
  { value: "regulier", label: "Régulier", hint: "3 séances ou plus par semaine" },
];

const TIMING_OPTIONS: { value: PostureDiagnosticInput["painTiming"]; label: string; hint: string }[] = [
  { value: "matin", label: "Surtout le matin au réveil", hint: "Raideur nocturne ou oreiller/matelas" },
  { value: "milieu-journee", label: "Dès le milieu de journée", hint: "Apparition rapide au poste de travail" },
  { value: "fin-journee", label: "En fin de journée", hint: "Accumulation de la fatigue posturale" },
  { value: "prevention", label: "Pas de moment précis", hint: "Objectif bien-être & mobilité générale" },
];

const TOTAL_STEPS = 5;

export function PostureDiagnosticForm() {
  const legendRef = useRef<HTMLLegendElement>(null);
  const [step, setStep] = useState(1);
  const [sittingHours, setSittingHours] = useState<PostureDiagnosticInput["sittingHours"]>("6-8h");
  const [painAreas, setPainAreas] = useState<PostureDiagnosticInput["painAreas"]>(["nuque-cervicales"]);
  const [workstation, setWorkstation] = useState<PostureDiagnosticInput["workstation"]>("laptop-seul");
  const [activityLevel, setActivityLevel] = useState<PostureDiagnosticInput["activityLevel"]>("modere");
  const [painTiming, setPainTiming] = useState<PostureDiagnosticInput["painTiming"]>("fin-journee");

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
      const response = await fetch("/api/diagnostic-posture", {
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
        setError(data.error || "Impossible de générer la routine. Réessayez.");
        return;
      }

      setResult({
        routine: data.routine,
        source: data.source || "gemini",
      });
    } catch {
      setError("Erreur de connexion au serveur. Vérifiez votre connexion et réessayez.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyRoutine() {
    if (!result) return;
    const { routine } = result;
    const text = [
      `AuraPosture — ${routine.postureProfile}`,
      routine.summary,
      "",
      "ROUTINE D'ÉTIREMENTS :",
      ...routine.exercises.map(
        (ex, i) =>
          `${i + 1}. ${ex.name} (${ex.duration} · ${ex.targetArea})\n   - ${ex.steps.join("\n   - ")}\n   Respiration : ${ex.breathingTip}`
      ),
      "",
      "AJUSTEMENTS ERGONOMIQUES :",
      ...routine.ergonomicAdjustments.map((adj) => `- ${adj}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard indisponible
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
              <strong>Mode aperçu local :</strong> cette routine a été générée via le moteur de
              démonstration local car <code>GEMINI_API_KEY</code> n&apos;est pas encore renseignée
              dans <code>.env.local</code>. Ajoutez votre clé Google AI Studio pour activer la
              génération personnalisée en direct via Gemini.
            </p>
          </div>
        ) : null}

        <div className="rounded-3xl border border-sage-200 bg-surface p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-800">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{routine.postureProfile}</span>
              </span>
              <span className="rounded-full border border-border bg-surface-soft px-3 py-1 text-xs font-medium text-ink-700">
                Vigilance : {routine.vigilanceLevel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-soft px-3 py-1 text-xs font-medium text-ink-700">
                <Clock className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                {routine.estimatedDurationMinutes} min / séance
              </span>
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopyRoutine}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-700 hover:bg-surface-soft"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? "Copié" : "Copier"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-700 hover:bg-surface-soft"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Imprimer</span>
              </button>
            </div>
          </div>

          <p className="mt-5 text-base leading-relaxed text-ink-700">
            {routine.summary}
          </p>
        </div>

        <section aria-labelledby="routine-exercices-titre">
          <h2
            id="routine-exercices-titre"
            className="font-display text-2xl font-bold text-ink-900"
          >
            Votre routine d&apos;étirements personnalisée
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {routine.exercises.map((exercise, index) => (
              <article
                key={`${exercise.name}-${index}`}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-sage-600">
                    Exercice {index + 1} · {exercise.targetArea}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink-900">
                    {exercise.name}
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-500">
                  <span className="rounded-md bg-surface-soft px-2.5 py-1 font-medium text-ink-700">
                    Durée : {exercise.duration}
                  </span>
                  <span className="rounded-md bg-surface-soft px-2.5 py-1 font-medium text-ink-700">
                    Fréquence : {exercise.frequency}
                  </span>
                </div>

                <ol className="mt-4 flex-1 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
                  {exercise.steps.map((stepText, stepIdx) => (
                    <li key={stepIdx}>{stepText}</li>
                  ))}
                </ol>

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-sage-50 p-3 text-xs leading-relaxed text-sage-900">
                  <Wind className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
                  <span>
                    <strong>Respiration :</strong> {exercise.breathingTip}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="ajustements-poste-titre"
          className="rounded-3xl border border-border bg-surface-soft/80 p-6 sm:p-8"
        >
          <h2
            id="ajustements-poste-titre"
            className="font-display text-xl font-bold text-ink-900"
          >
            3 ajustements immédiats pour votre poste
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
            {routine.ergonomicAdjustments.map((adjustment, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span>{adjustment}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-xs leading-relaxed text-ink-500">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-sage-600" aria-hidden="true" />
          <p>{routine.medicalDisclaimer}</p>
        </div>

        <div className="flex justify-center print:hidden">
          <button
            type="button"
            onClick={resetDiagnostic}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 hover:bg-sage-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Refaire un nouveau diagnostic</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      action="/api/diagnostic-posture"
      method="POST"
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs sm:p-10"
    >
      {/* Indicateur d'avancement accessible */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-ink-500">
          <span>
            Question {step} sur {TOTAL_STEPS}
          </span>
          <span className="text-sage-700">{Math.round((step / TOTAL_STEPS) * 100)} %</span>
        </div>
        <progress
          value={step}
          max={TOTAL_STEPS}
          aria-label={`Étape ${step} sur ${TOTAL_STEPS}`}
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

      {/* Étape 1 */}
      {step === 1 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-display text-xl font-bold text-ink-900 focus:outline-none sm:text-2xl"
          >
            Combien d&apos;heures passez-vous assis(e) par jour en moyenne ?
          </legend>
          <p className="mt-1.5 text-sm text-ink-500">
            Incluez le travail sur écran, les transports et le temps assis en soirée.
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
                      : "border-border bg-surface hover:border-sage-200 hover:bg-surface-soft/60"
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
                  <span className="block font-display text-sm font-bold text-ink-900">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-ink-500">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Étape 2 */}
      {step === 2 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-display text-xl font-bold text-ink-900 focus:outline-none sm:text-2xl"
          >
            Quelles zones présentent des tensions ou des raideurs ?
          </legend>
          <p className="mt-1.5 text-sm text-ink-500">
            Vous pouvez sélectionner plusieurs zones (ou choisir l&apos;option prévention).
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
                      : "border-border bg-surface hover:border-sage-200 hover:bg-surface-soft/60"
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
                    <span className="block font-display text-sm font-bold text-ink-900">
                      {option.label}
                    </span>
                    <span className="mt-1 block text-xs text-ink-500">{option.hint}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      selected
                        ? "border-sage-600 bg-sage-600 text-white"
                        : "border-border bg-white"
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

      {/* Étape 3 */}
      {step === 3 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-display text-xl font-bold text-ink-900 focus:outline-none sm:text-2xl"
          >
            Quel matériel utilisez-vous principalement pour travailler ?
          </legend>
          <p className="mt-1.5 text-sm text-ink-500">
            Cela nous permet d&apos;adapter les ajustements ergonomiques à votre configuration réelle.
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
                      : "border-border bg-surface hover:border-sage-200 hover:bg-surface-soft/60"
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
                  <span className="block font-display text-sm font-bold text-ink-900">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-ink-500">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Étape 4 */}
      {step === 4 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-display text-xl font-bold text-ink-900 focus:outline-none sm:text-2xl"
          >
            Quel est votre rythme d&apos;activité physique hebdomadaire ?
          </legend>
          <p className="mt-1.5 text-sm text-ink-500">
            Toute activité compte : marche active, natation, renforcement, yoga, vélo.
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
                      : "border-border bg-surface hover:border-sage-200 hover:bg-surface-soft/60"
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
                  <span className="block font-display text-sm font-bold text-ink-900">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-ink-500">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Étape 5 */}
      {step === 5 ? (
        <fieldset>
          <legend
            ref={legendRef}
            tabIndex={-1}
            className="font-display text-xl font-bold text-ink-900 focus:outline-none sm:text-2xl"
          >
            À quel moment ressentez-vous le plus d&apos;inconfort ?
          </legend>
          <p className="mt-1.5 text-sm text-ink-500">
            Dernière étape avant la création de votre routine personnalisée.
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
                      : "border-border bg-surface hover:border-sage-200 hover:bg-surface-soft/60"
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
                  <span className="block font-display text-sm font-bold text-ink-900">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-ink-500">{option.hint}</span>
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

      {/* Actions navigation */}
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-6">
        <button
          type="button"
          onClick={() => goToStep(Math.max(1, step - 1))}
          disabled={step === 1 || loading}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Précédent</span>
        </button>

        {step < TOTAL_STEPS ? (
          <button
            type="submit"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sage-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-700"
          >
            <span>Suivant</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sage-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-sage-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Création de votre routine...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Générer ma routine personnalisée</span>
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
