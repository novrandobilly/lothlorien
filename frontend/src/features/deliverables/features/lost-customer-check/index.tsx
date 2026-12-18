import { ShieldCheck } from "lucide-react";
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
    <section data-light="night">
      <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 lg:px-12 lg:pt-44 lg:pb-32">
        <p className="text-lg text-(--soft)">{copy.eyebrow}</p>
        <h1 className="display mt-3 max-w-[18ch] text-[clamp(2.5rem,6vw,4.75rem)]">{copy.title}</h1>
        <div className="mt-8 flex max-w-2xl gap-4 rounded-sm border border-(--line) bg-(--panel) p-5 sm:p-6">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0" strokeWidth={1.75} />
          <div>
            <p className="text-lg leading-snug font-semibold">{copy.privacyTitle}</p>
            <p className="mt-1 leading-snug text-(--soft)">{copy.privacyBody}</p>
          </div>
        </div>
        <div className="mt-12 lg:mt-16">
          <LostCustomerCheck locale={locale} />
        </div>
      </div>
    </section>
  );
}

export default LostCustomerCheckSection;
