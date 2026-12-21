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
      <main>
        <div className="gutter bg-mint pt-[clamp(36px,5vw,64px)] pb-[clamp(8px,2vw,20px)]">
          <h1 className="heading max-w-[11em] text-[clamp(46px,6vw,77px)] leading-[.98] text-balance">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-[27em] text-[22px] leading-[1.42]">{hero.text}</p>
        </div>
        <CitySection locale={locale} />
        <GuideListSection locale={locale} />
        <ServiceSection locale={locale} />
        <ClosingSection locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export default HomePageFeature;
