import type { Locale } from "@/lib/i18n";
import { faqCopy } from "./constants";
import { ClosingCall } from "./features/ClosingCall";

interface FaqSectionProps {
  locale: Locale;
}

export function FaqSection({ locale }: FaqSectionProps) {
  const copy = faqCopy[locale];

  return (
    <section data-light="day">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <h2 className="display max-w-[16ch] text-[clamp(2.125rem,5vw,4rem)]">{copy.title}</h2>
        <dl className="mt-10 border-b border-(--line) lg:mt-16">
          {copy.items.map((item) => (
            <div
              key={item.question}
              className="grid gap-x-16 gap-y-2 border-t border-(--line) py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:py-8"
            >
              <dt className="max-w-[24ch] text-2xl leading-tight font-semibold text-balance">{item.question}</dt>
              <dd className="max-w-[62ch] text-lg leading-normal">{item.answer}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-24 lg:mt-40">
          <ClosingCall title={copy.closingTitle} body={copy.closingBody} locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
