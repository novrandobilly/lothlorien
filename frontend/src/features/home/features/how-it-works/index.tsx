import type { Locale } from "@/lib/i18n";
import { howItWorksCopy } from "./constants";
import { StepItem } from "./features/StepItem";

interface HowItWorksSectionProps {
  locale: Locale;
}

export function HowItWorksSection({ locale }: HowItWorksSectionProps) {
  const copy = howItWorksCopy[locale];

  return (
    <section data-light="dawn">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <h2 className="display max-w-[15ch] text-[clamp(2.125rem,5vw,4rem)]">{copy.title}</h2>
        <ol className="mt-10 grid gap-1.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[1fr_1fr_1.35fr_1fr]">
          {copy.steps.map((step) => (
            <StepItem key={step.title} step={step} owner={step.isYours ? copy.yours : copy.ours} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorksSection;
