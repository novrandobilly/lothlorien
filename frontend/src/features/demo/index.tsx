import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brandFont } from "@/constants/typography";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { DemoCycleSection } from "./features/demo-cycle";

interface DemoPageFeatureProps {
  locale?: Locale;
}

/** One round of the service on sample data. Owners bring their own file to the calculator instead. */
export function DemoPageFeature({ locale = "en" }: DemoPageFeatureProps) {
  return (
    <div lang={locale} className={cn(brandFont.className, "relative text-[17px] leading-normal")}>
      <Header locale={locale} tone="onLight" translatedPath="/demo" />
      <main>
        <DemoCycleSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}

export default DemoPageFeature;
