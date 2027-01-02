"use client";

import { useState } from "react";
import { Check, Link2, Printer, Share2 } from "lucide-react";

interface ArticleShareBarProps {
  title: string;
  url: string;
  imageUrl?: string;
}

export function ArticleShareBar({
  title,
  url,
  imageUrl,
}: ArticleShareBarProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedMedia = imageUrl ? encodeURIComponent(imageUrl) : "";

  const pinterestUrl = `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}${
    encodedMedia ? `&media=${encodedMedia}` : ""
  }`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  const xUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal/8 bg-white/75 px-4 py-3 print:hidden">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-warm-gray">
        <Share2 className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
        <span>Share or save</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-charcoal/12 bg-alabaster px-3 py-1 text-xs font-medium text-charcoal transition-colors hover:border-sage-500/40 hover:bg-sand/70"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-sage-600" aria-hidden="true" />
          ) : (
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? "Link copied" : "Copy link"}</span>
        </button>

        <a
          href={pinterestUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center rounded-full border border-charcoal/12 bg-alabaster px-3 py-1 text-xs font-medium text-charcoal transition-colors hover:border-sage-500/40 hover:bg-sand/70"
        >
          Pinterest
        </a>

        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center rounded-full border border-charcoal/12 bg-alabaster px-3 py-1 text-xs font-medium text-charcoal transition-colors hover:border-sage-500/40 hover:bg-sand/70"
        >
          LinkedIn
        </a>

        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center rounded-full border border-charcoal/12 bg-alabaster px-3 py-1 text-xs font-medium text-charcoal transition-colors hover:border-sage-500/40 hover:bg-sand/70"
        >
          X
        </a>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-sage-500/35 bg-sage-50 px-3 py-1 text-xs font-medium text-sage-700 transition-colors hover:bg-sage-600 hover:text-alabaster"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print / PDF</span>
        </button>
      </div>
    </div>
  );
}
