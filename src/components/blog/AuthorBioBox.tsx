import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface AuthorBioBoxProps {
  author: string;
  role: string;
}

const AUTHOR_BIOS: Record<string, string> = {
  "Claire Bennett":
    "Claire writes practical, biomechanics-informed guides on home-office ergonomics, desk geometry, and realistic posture habits for knowledge workers.",
  "Dr. Julian Mercer":
    "Julian advises AuraPostura on spinal biomechanics, sleep alignment, and gentle restorative mobility routines designed for everyday life.",
};

export function AuthorBioBox({ author, role }: AuthorBioBoxProps) {
  const bio =
    AUTHOR_BIOS[author] ||
    "Contributor to the AuraPostura editorial desk, translating ergonomic principles and spinal biomechanics into clear daily practices.";

  const initials = author
    .split(/\s+/)
    .filter((part) => !part.endsWith("."))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  return (
    <aside
      aria-label={`About ${author}`}
      className="glass-card mt-10 flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-start"
    >
      <div
        aria-hidden="true"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sage-100 font-serif text-xl font-semibold text-sage-700"
      >
        {initials || "AP"}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-serif text-xl font-medium text-charcoal">
            {author}
          </p>
          <span className="inline-flex items-center gap-1 rounded-full bg-sage-50 px-2.5 py-0.5 text-[11px] font-medium text-sage-700">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            {role}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-warm-gray">{bio}</p>

        <Link
          href="/about"
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sage-600 transition-colors hover:text-charcoal"
        >
          <span>Learn about our editorial standards</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
