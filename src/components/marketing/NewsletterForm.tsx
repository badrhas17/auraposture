"use client";

import { useState, useId, useRef } from "react";
import { CheckCircle2, Mail, ArrowRight, AlertCircle } from "lucide-react";

interface NewsletterFormProps {
  source?: string;
  compact?: boolean;
}

export function NewsletterForm({
  source = "accueil",
  compact = false,
}: NewsletterFormProps) {
  const emailInputId = useId();
  const statusId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function validateEmailField(): boolean {
    const input = inputRef.current;
    if (!input) return true;
    if (!input.validity.valid) {
      setStatus("error");
      setMessage(
        "Veuillez saisir une adresse e-mail valide (ex. vous@exemple.fr)."
      );
      return false;
    }
    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateEmailField()) {
      inputRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "Impossible d'enregistrer votre inscription.");
        inputRef.current?.focus();
        return;
      }

      setStatus("success");
      setMessage(
        data.message ||
          "Merci ! Vous recevrez nos prochains guides ergonomiques chaque semaine."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Erreur réseau temporaire. Réessayez dans un instant.");
    }
  }

  return (
    <section
      aria-labelledby={`${emailInputId}-heading`}
      className={`rounded-3xl border border-sage-200/80 bg-sage-50/90 ${
        compact ? "p-6 sm:p-8" : "p-8 sm:p-12"
      }`}
    >
      <div className="mx-auto max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-sage-700 shadow-2xs">
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Lettre hebdomadaire — Zéro spam</span>
        </div>

        <h2
          id={`${emailInputId}-heading`}
          className={`mt-4 font-display font-bold text-ink-900 ${
            compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
          }`}
        >
          1 routine dos + 1 conseil ergonomie chaque dimanche
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-700 sm:text-base">
          Des exercices courts de 5 minutes, des checklists de réglage de poste
          et nos nouveaux dossiers vérifiés pour travailler sans tensions.
        </p>

        {status === "success" ? (
          <div
            id={statusId}
            role="status"
            aria-live="polite"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-sage-200 bg-white p-4 text-sm text-sage-900"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-sage-600"
              aria-hidden="true"
            />
            <p>{message}</p>
          </div>
        ) : (
          <form
            action="/api/newsletter"
            method="POST"
            onSubmit={handleSubmit}
            aria-labelledby={`${emailInputId}-heading`}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            noValidate
          >
            <label htmlFor={emailInputId} className="sr-only">
              Votre adresse e-mail
            </label>
            <input
              ref={inputRef}
              id={emailInputId}
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="send"
              placeholder="vous@exemple.fr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              onBlur={() => {
                if (email.trim().length > 0) {
                  validateEmailField();
                }
              }}
              aria-invalid={status === "error" ? "true" : "false"}
              aria-describedby={status === "error" ? statusId : undefined}
              className="min-h-12 flex-1 rounded-xl border border-border bg-white px-4 text-base text-ink-900 placeholder:text-ink-500/80 focus:border-sage-600 focus:outline-none user-invalid:border-red-600"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sage-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-sage-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {status === "submitting" ? "Inscription..." : "S'inscrire"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {status === "error" && message ? (
          <p
            id={statusId}
            role="alert"
            className="mt-3 flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{message}</span>
          </p>
        ) : null}

        <p className="mt-3 text-xs text-ink-500">
          Désinscription en un clic. Vos données restent confidentielles
          conformément à notre{" "}
          <a
            href="/politique-de-confidentialite"
            className="underline hover:text-sage-700"
          >
            politique de confidentialité
          </a>
          .
        </p>
      </div>
    </section>
  );
}
