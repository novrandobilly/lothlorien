import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brandFont } from "@/constants/typography";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LostCustomerCheckSection } from "./features/lost-customer-check";
import { RoughEstimateSection } from "./features/rough-estimate";

interface CalculatorPageFeatureProps {
  locale?: Locale;
}

/** A plain tool page: the file check first, the rough estimate for owners without a file under it. */
export function CalculatorPageFeature({ locale = "en" }: CalculatorPageFeatureProps) {
  return (
    <div lang={locale} className={cn(brandFont.className, "relative text-[17px] leading-normal")}>
      <Header locale={locale} tone="onLight" translatedPath="/calculator" />
      <main>
        <LostCustomerCheckSection locale={locale} />
        <RoughEstimateSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}

export default CalculatorPageFeature;
