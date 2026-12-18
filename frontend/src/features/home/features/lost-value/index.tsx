import { LostCustomers } from "@/components/retention/LostCustomers";
import { sampleBusinesses } from "@/components/retention/constants";
import { ActionButton } from "@/components/ui/ActionButton";
import { localePath, type Locale } from "@/lib/i18n";
import { lostValueCopy } from "./constants";

interface LostValueSectionProps {
  locale: Locale;
}

/** The first scene of the demo. A name opens that customer's story in the full demo. */
export function LostValueSection({ locale }: LostValueSectionProps) {
  const copy = lostValueCopy[locale];
  const demoPath = localePath(locale, "/demo");

  return (
    <section data-light="dusk">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <LostCustomers
          business={sampleBusinesses.tennis}
          locale={locale}
          demoPath={demoPath}
          heading={
            <>
              <h2 className="display max-w-[14ch] text-[clamp(2.125rem,5vw,4rem)]">{copy.title}</h2>
              <p className="mt-6 text-(--soft)">{copy.example}</p>
            </>
          }
          action={
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ActionButton href={demoPath} className="w-full sm:w-auto">
                {copy.demoLink}
              </ActionButton>
              <ActionButton variant="quiet" href={`${demoPath}/supplier`} className="-ml-2 sm:ml-0">
                {copy.supplierLink}
              </ActionButton>
            </div>
          }
        />
      </div>
    </section>
  );
}

export default LostValueSection;
