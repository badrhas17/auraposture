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
          "Merci ! Vous recevrez nos prochains guides ergonomiques chaque dimanche."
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
      className={`relative overflow-hidden rounded-[2rem] border border-sage-500/20 bg-gradient-to-br from-sand/85 via-sand/55 to-sage-50 ${
        compact ? "p-7 sm:p-10" : "p-8 sm:p-14"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sage-500/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-sage-600">
          <Mail className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          <span>Lettre du dimanche · Zéro spam</span>
        </span>

        <h2
          id={`${emailInputId}-heading`}
          className={`mt-5 font-serif font-medium leading-tight text-charcoal ${
            compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
          }`}
        >
          Une routine dos &amp; un repère{" "}
          <span className="italic text-sage-600">ergonomique</span> chaque semaine
        </h2>

        <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-warm-gray sm:text-base">
          Des micro-pratiques de 5 minutes, des checklists de réglage de poste
          et nos nouveaux dossiers vérifiés pour habiter vos journées sans tension.
        </p>

        {status === "success" ? (
          <div
            id={statusId}
            role="status"
            aria-live="polite"
            className="glass-card mx-auto mt-7 flex max-w-lg items-start gap-3 rounded-2xl p-4 text-left text-sm text-charcoal"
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
            className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row"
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
              className="min-h-12 flex-1 rounded-full border border-charcoal/12 bg-white/85 px-5 text-base text-charcoal placeholder:text-warm-gray/80 focus:border-sage-600 focus:outline-none user-invalid:border-red-600"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-primary min-h-12 shrink-0 px-6 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {status === "submitting" ? "Inscription..." : "Rejoindre"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {status === "error" && message ? (
          <p
            id={statusId}
            role="alert"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{message}</span>
          </p>
        ) : null}

        <p className="mt-4 text-xs text-warm-gray">
          Désinscription en un clic. Vos données restent confidentielles
          conformément à notre{" "}
          <a
            href="/politique-de-confidentialite"
            className="underline decoration-sage-500/50 underline-offset-4 hover:text-sage-600"
          >
            politique de confidentialité
          </a>
          .
        </p>
      </div>
    </section>
  );
}
