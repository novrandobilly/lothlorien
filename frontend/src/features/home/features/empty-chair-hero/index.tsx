import { AuditCall } from "@/components/AuditCall";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { heroCopy } from "./constants";
import { HeroPicture } from "./features/HeroPicture";

interface EmptyChairHeroProps {
  locale: Locale;
}

// The longer Indonesian headline needs a smaller size to leave the chair alone.
const headlineSize: Record<Locale, string> = {
  en: "text-[clamp(3rem,14.5vw,6rem)] wide:text-[clamp(3.5rem,6.1vw,7rem)]",
  id: "text-[clamp(2.25rem,10.4vw,5rem)] wide:text-[clamp(2.75rem,4.5vw,5.25rem)]",
};

export function EmptyChairHero({ locale }: EmptyChairHeroProps) {
  const copy = heroCopy[locale];

  return (
    <section data-light="night" className="relative overflow-hidden wide:min-h-[min(100svh,62vw)]">
      <div className="relative h-[clamp(17rem,46svh,40rem)] sm:aspect-[1.75] sm:h-auto wide:aspect-auto wide:absolute wide:inset-0">
        <HeroPicture alt={copy.imageAlt} />
        <div aria-hidden="true" className="hero-shade absolute inset-0" />
        {/* Keeps the logo readable against the bright window. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/75 to-transparent" />
        {/* The lamp warms up once. At rest this layer is invisible. */}
        <div aria-hidden="true" className="lamp-warm-up pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </div>

      <div className="relative px-5 pt-7 pb-12 sm:px-8 wide:absolute wide:bottom-[5vw] wide:left-[5vw] wide:w-[42%] wide:p-0">
        <h1 className={cn("display leading-[0.94]", headlineSize[locale])}>
          {copy.headline.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="mt-5 max-w-[36ch] text-lg leading-snug wide:mt-[1.6vw] wide:text-[clamp(1.125rem,1.45vw,1.5rem)]">
          {copy.body}
        </p>
        <AuditCall locale={locale} className="mt-7 wide:mt-[2vw]" />
      </div>
    </section>
  );
}

export default EmptyChairHero;
