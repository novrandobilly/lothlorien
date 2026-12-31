import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import type { Locale } from "@/lib/locale";
import { homeCopy } from "./constants";
import { CitySection } from "./features/city";
import { ClosingSection } from "./features/closing";
import { GuideListSection } from "./features/guide-list";
import { ServiceSection } from "./features/service";

interface HomePageFeatureProps {
  locale: Locale;
}

export function HomePageFeature({ locale }: HomePageFeatureProps) {
  const { hero } = homeCopy[locale];

  return (
    <>
      <div className="bg-mint">
        <SiteHeader locale={locale} />
      </div>
      <main className="bg-mint">
        {/* With the 51px header, the text, city and card fill exactly one screen on a laptop. Spare
            height goes above and below the text, which reaches into the empty sky of the city.
            The 66vw keeps it from stretching on tall screens. */}
        <div className="wide:flex wide:min-h-[calc(min(100svh,66vw)-51px)] wide:flex-col">
          <div className="gutter pointer-events-none relative z-10 pt-5 pb-3 desk:pt-6 wide:-mb-[5.4vw] wide:flex wide:flex-1 wide:flex-col wide:justify-center wide:py-1.5">
            <h1 className="heading pointer-events-auto w-fit max-w-[14em] text-[38px] leading-[1.02] text-balance desk:text-[clamp(38px,min(4.2vw,7vh),77px)]">
              {hero.title.map((line) => (
                <span key={line} className="desk:block">
                  {line}{" "}
                </span>
              ))}
            </h1>
            <p className="pointer-events-auto mt-3 w-fit max-w-[27em] text-balance text-lg leading-[1.4] desk:text-[clamp(18px,2.5vh,22px)]">
              {hero.text}
            </p>
          </div>
          <CitySection locale={locale} />
        </div>
        <GuideListSection locale={locale} />
        <ServiceSection locale={locale} />
        <ClosingSection locale={locale} />
      </main>
      <SiteFooter locale={locale} sunny />
    </>
  );
}

export default HomePageFeature;
