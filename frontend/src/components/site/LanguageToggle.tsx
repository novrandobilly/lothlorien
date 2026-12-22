"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALES, localePath, stripLocale, type Locale } from "@/lib/locale";
import { Flag } from "./Flag";

const NAMES: Record<Locale, string> = { id: "Bahasa Indonesia", en: "English" };
/** As long as the slide below, so the new page opens with the knob already in place. */
const SLIDE_MS = 320;

interface LanguageToggleProps {
  locale: Locale;
  label: string;
}

/** Leads to the page you are on, in the other language. */
export function LanguageToggle({ locale, label }: LanguageToggleProps) {
  const path = stripLocale(usePathname());
  const router = useRouter();
  const [active, setActive] = useState(locale);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const slideThenOpen = (event: React.MouseEvent, next: Locale) => {
    // Leave "open in a new tab" to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearTimeout(timer.current);
    setActive(next);
    if (next === locale) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(
      () => router.push(localePath(next, path), { scroll: false }),
      still ? 0 : SLIDE_MS,
    );
  };

  return (
    <div role="group" aria-label={label} className="relative flex rounded-full bg-white/60 p-0.5">
      <span
        aria-hidden
        className="absolute top-0.5 left-0.5 h-10 w-12 rounded-full bg-white shadow-[0_1px_4px_rgb(31_66_73/.18)] transition-transform duration-[320ms] ease-[cubic-bezier(.34,1.45,.5,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(${LOCALES.indexOf(active) * 100}%)` }}
      />
      {LOCALES.map((each) => (
        <Link
          key={each}
          href={localePath(each, path)}
          hrefLang={each}
          lang={each}
          aria-label={NAMES[each]}
          title={NAMES[each]}
          aria-current={each === locale ? "true" : undefined}
          data-active={each === active || undefined}
          onClick={(event) => slideThenOpen(event, each)}
          className="relative grid h-10 w-12 scale-[.82] place-items-center rounded-full opacity-55 transition-[transform,opacity] duration-[320ms] ease-out-soft hover:opacity-100 data-active:scale-100 data-active:opacity-100 motion-reduce:transition-none"
        >
          <Flag locale={each} />
        </Link>
      ))}
    </div>
  );
}
