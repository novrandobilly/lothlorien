import type { Locale } from "@/lib/locale";
import { serviceCopy } from "./constants";

interface ServiceSectionProps {
  locale: Locale;
}

export function ServiceSection({ locale }: ServiceSectionProps) {
  const { title, steps } = serviceCopy[locale];

  return (
    <section id="jasa" className="gutter bg-sun pt-20 pb-[84px]">
      <h2 className="heading mb-9 max-w-[12em] text-[clamp(42px,5.6vw,72px)] leading-[.98]">
        {title}
      </h2>
      <div className="grid gap-x-[52px] gap-y-9 text-xl leading-[1.48] desk:grid-cols-3">
        {steps.map((step) => (
          <div key={step.title}>
            <h3 className="heading mb-1.5 text-[28px] leading-[1.15]">{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServiceSection;
