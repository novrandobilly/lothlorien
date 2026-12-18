import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brandFont } from "@/constants/typography";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { EmptyChairHero } from "./features/empty-chair-hero";
import { HowItWorksSection } from "./features/how-it-works";

interface HomePageFeatureProps {
  locale?: Locale;
}

/** One room, from dark to light: each section sits on a brighter ground than the last. */
export function HomePageFeature({ locale = "en" }: HomePageFeatureProps) {
  return (
    <div lang={locale} className={cn(brandFont.className, "relative text-[17px] leading-normal")}>
      <Header locale={locale} tone="onDark" translatedPath="/" />
      <main>
        <EmptyChairHero locale={locale} />
        <HowItWorksSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}

export default HomePageFeature;
