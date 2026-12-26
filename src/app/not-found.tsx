import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-sage-600">
        Erreur 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
        Cette page n&apos;existe pas
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500 sm:text-base">
        Le lien que vous avez suivi est peut-être ancien ou incomplet. Revenez à
        l&apos;accueil ou explorez nos guides sur la posture et l&apos;ergonomie.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l&apos;accueil</span>
        </Link>
        <Link
          href="/blog"
          className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 hover:bg-sage-50"
        >
          Voir le blog
        </Link>
      </div>
    </div>
  );
}
