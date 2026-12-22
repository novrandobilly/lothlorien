import type { Locale } from "@/lib/locale";
import { serviceCopy } from "./constants";
import { StepsRoad } from "./features/StepsRoad";

interface ServiceSectionProps {
  locale: Locale;
}

export function ServiceSection({ locale }: ServiceSectionProps) {
  const { title, steps } = serviceCopy[locale];

  return (
    <section id="jasa" className="gutter overflow-hidden bg-sun pt-20 pb-[84px]">
      <h2 className="heading mb-12 max-w-[15em] text-[clamp(42px,5vw,68px)] leading-[1] text-balance">
        {title}
      </h2>
      <StepsRoad stops={steps.length} />
      <ol className="grid gap-x-[52px] gap-y-9 text-xl leading-[1.48] desk:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            {/* On a phone there is no road, so the number moves here. */}
            <span
              aria-hidden
              className="heading mb-3 grid size-12 place-items-center rounded-full border-[3px] border-ink bg-white text-[22px] desk:hidden"
            >
              {index + 1}
            </span>
            <h3 className="heading mb-1.5 text-[28px] leading-[1.15]">{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default ServiceSection;
