import type { Locale } from "@/lib/i18n";
import { calculatorCopy } from "./constants";
import { Calculator } from "./features/Calculator";

interface CalculatorSectionProps {
  locale: Locale;
}

/** The fallback for owners without a file: a rough count from memory. */
export function CalculatorSection({ locale }: CalculatorSectionProps) {
  const copy = calculatorCopy[locale];

  return (
    <section data-light="ember">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <h2 className="display max-w-[16ch] text-[clamp(2.125rem,5vw,4rem)]">{copy.title}</h2>
        <p className="mt-6 max-w-[48ch] text-lg text-(--soft)">{copy.intro}</p>
        <div className="mt-14 lg:mt-20">
          <Calculator locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default CalculatorSection;
