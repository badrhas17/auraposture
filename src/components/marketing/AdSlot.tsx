"use client";

import { useEffect, useRef } from "react";
import { GOOGLE_INTEGRATIONS } from "@/lib/config";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface AdSlotProps {
  slot: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

/**
 * Non-intrusive Google AdSense ad slot.
 * Completely inactive (renders null) until NEXT_PUBLIC_ADSENSE_ID is configured.
 */
export function AdSlot({
  slot,
  format = "auto",
  className = "",
}: AdSlotProps) {
  const adsenseId = GOOGLE_INTEGRATIONS.adsenseId;
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!adsenseId || initializedRef.current) return;
    initializedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors (e.g., ad blockers or script still loading)
    }
  }, [adsenseId]);

  if (!adsenseId) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 overflow-hidden rounded-2xl border border-charcoal/8 bg-sand/40 p-4 text-center ${className}`}
    >
      <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-warm-gray">
        Advertisement
      </p>
      <div className="min-h-[100px] w-full">
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={adsenseId}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
