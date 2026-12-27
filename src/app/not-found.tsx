import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-sage-600">
        <Compass className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-sage-600">
        404 Error
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-warm-gray sm:text-base">
        The link you followed may be outdated or moved. Head back home or
        explore our ergonomics and posture guides.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        <Link href="/blog" className="btn-secondary">
          Explore the blog
        </Link>
      </div>
    </div>
  );
}
