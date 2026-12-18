import type { Locale } from "@/lib/i18n";
import { calculatorCopy } from "./constants";
import { Calculator } from "./features/Calculator";

interface CalculatorSectionProps {
  locale: Locale;
}

/** A lead magnet: the owner counts their own lost customers before talking to anyone. */
export function CalculatorSection({ locale }: CalculatorSectionProps) {
  const copy = calculatorCopy[locale];

  return (
    <section data-light="night">
      <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 lg:px-12 lg:pt-44 lg:pb-32">
        <h1 className="display max-w-[16ch] text-[clamp(2.5rem,6vw,4.75rem)]">{copy.title}</h1>
        <p className="mt-6 max-w-[48ch] text-lg text-(--soft)">{copy.intro}</p>
        <div className="mt-14 lg:mt-20">
          <Calculator locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default CalculatorSection;
