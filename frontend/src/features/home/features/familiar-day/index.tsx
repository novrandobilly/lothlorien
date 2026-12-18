import type { Locale } from "@/lib/i18n";
import { ChairRow } from "../../components/ChairRow";
import { familiarDayCopy } from "./constants";

interface FamiliarDaySectionProps {
  locale: Locale;
}

export function FamiliarDaySection({ locale }: FamiliarDaySectionProps) {
  const copy = familiarDayCopy[locale];

  return (
    <section data-light="ember">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-14 sm:px-8 lg:px-12 lg:pt-32 lg:pb-20">
        <h2 className="display max-w-[16ch] text-[clamp(2.125rem,5vw,4rem)]">{copy.title}</h2>
        <div className="mt-12 grid gap-10 lg:mt-20 lg:gap-16">
          {copy.moments.map((moment) => (
            <p
              key={moment}
              className="max-w-[30ch] text-[clamp(1.5rem,2.9vw,2.375rem)] leading-[1.22] font-medium text-pretty lg:nth-2:ml-[22%] lg:nth-3:ml-[44%]"
            >
              {moment}
            </p>
          ))}
        </div>
        <div className="mt-16 lg:mt-28">
          <ChairRow />
        </div>
      </div>
    </section>
  );
}

export default FamiliarDaySection;
