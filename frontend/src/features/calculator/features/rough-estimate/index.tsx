import type { Locale } from "@/lib/i18n";
import { roughEstimateCopy } from "./constants";
import { RoughEstimate } from "./features/RoughEstimate";

interface RoughEstimateSectionProps {
  locale: Locale;
}

/** The fallback for owners without a file: a rough count from memory. */
export function RoughEstimateSection({ locale }: RoughEstimateSectionProps) {
  const copy = roughEstimateCopy[locale];

  return (
    <section data-light="morning">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <h2 className="text-[1.375rem] leading-tight font-semibold">{copy.title}</h2>
        <p className="mt-1 text-(--soft)">{copy.intro}</p>
        <div className="mt-6">
          <RoughEstimate locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default RoughEstimateSection;
