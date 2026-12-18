"use client";

import React, { useEffect, useRef } from "react";
import { formatRupiah } from "@/components/retention/lost-value";
import type { Locale } from "@/lib/i18n";

interface RisingRupiahProps {
  amount: number;
  locale: Locale;
}

const DELAY_MS = 350;
const DURATION_MS = 1100;

/** Counts up once. The final amount is what renders, so it survives without JavaScript or motion. */
export function RisingRupiah({ amount, locale }: RisingRupiahProps) {
  const visual = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = visual.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const start = performance.now() + DELAY_MS;
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
      const eased = 1 - (1 - progress) ** 3;
      // Whole ten-thousands while counting keep the figure readable.
      element.textContent = formatRupiah(
        progress === 1 ? amount : Math.round((amount * eased) / 10_000) * 10_000,
        locale,
      );
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      element.textContent = formatRupiah(amount, locale);
    };
  }, [amount, locale]);

  return (
    <>
      <span className="sr-only">{formatRupiah(amount, locale)}</span>
      <span ref={visual} aria-hidden="true">
        {formatRupiah(amount, locale)}
      </span>
    </>
  );
}
