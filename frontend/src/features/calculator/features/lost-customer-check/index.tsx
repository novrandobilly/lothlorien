import type { Locale } from "@/lib/i18n";
import { lostCustomerCheckCopy } from "./constants";
import { LostCustomerCheck } from "./features/LostCustomerCheck";

interface LostCustomerCheckSectionProps {
  locale: Locale;
}

/** The owner's own file, read in their browser, turned into who stopped buying and what could come back. */
export function LostCustomerCheckSection({ locale }: LostCustomerCheckSectionProps) {
  const copy = lostCustomerCheckCopy[locale];

  return (
    <section data-light="day">
      <div className="mx-auto max-w-5xl px-5 pt-24 pb-14 sm:px-8 lg:pt-28">
        <h1 className="text-[1.75rem] leading-tight font-semibold">{copy.title}</h1>
        <p className="mt-1 text-(--soft)">{copy.intro}</p>
        <div className="mt-6">
          <LostCustomerCheck locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default LostCustomerCheckSection;
