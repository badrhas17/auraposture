import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Lightbulb,
  Sparkles,
  Wind,
} from "lucide-react";
import type { AnchorHTMLAttributes, BlockquoteHTMLAttributes } from "react";
import { ActionChecklist } from "./ActionChecklist";

function MdxLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href = "", children, ...rest } = props;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="font-medium text-sage-600 hover:text-charcoal">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-sage-600 hover:text-charcoal"
      {...rest}
    >
      {children}
    </a>
  );
}

function MdxBlockquote(props: BlockquoteHTMLAttributes<HTMLQuoteElement>) {
  return <blockquote {...props} />;
}

export function KeyTakeaways({
  title = "Key takeaways",
  items,
}: {
  title?: string;
  items: string[];
}) {
  return (
    <aside
      aria-label={title}
      className="not-prose my-8 rounded-3xl border border-sage-500/25 bg-sage-50/90 p-6 sm:p-7"
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sage-700">
        <Lightbulb className="h-4 w-4" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-charcoal/90">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-600" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function StretchCard({
  name,
  area,
  duration,
  breathing,
  steps,
}: {
  name: string;
  area: string;
  duration: string;
  breathing: string;
  steps: string[];
}) {
  return (
    <div className="not-prose glass-card my-6 rounded-3xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-600">
            {area}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-charcoal">
            {name}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-medium text-charcoal">
          <Clock className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
          {duration}
        </span>
      </div>

      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-charcoal/85">
        {steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      <div className="mt-4 flex items-start gap-2 rounded-2xl bg-sage-50 p-3 text-xs leading-relaxed text-sage-900">
        <Wind className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
        <span>
          <strong>Breathing cue:</strong> {breathing}
        </span>
      </div>
    </div>
  );
}

export function PostureCheckCta({
  title = "Want a stretching routine tailored to your exact desk?",
  description = "Answer 5 quick questions about your sitting hours, tight spots, and setup to get a personalized 8-minute plan powered by Google Gemini.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <aside className="not-prose my-10 rounded-3xl border border-sage-500/25 bg-gradient-to-br from-sand/85 via-sand/50 to-sage-50 p-6 sm:p-8 print:hidden">
      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-600">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Free 1-Minute Tool
      </span>
      <h3 className="mt-3 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
        {title}
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-warm-gray">
        {description}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/posture-check" className="btn-primary">
          <span>Take the Free Posture Check</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/desk-calculator" className="btn-secondary">
          <span>Desk Height Calculator</span>
        </Link>
      </div>
    </aside>
  );
}

export { ActionChecklist };

export const mdxComponents = {
  a: MdxLink,
  blockquote: MdxBlockquote,
  KeyTakeaways,
  ActionChecklist,
  StretchCard,
  PostureCheckCta,
};
