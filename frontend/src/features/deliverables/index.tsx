import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brandFont } from "@/constants/typography";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { CalculatorSection } from "./features/calculator";
import { LostCustomerCheckSection } from "./features/lost-customer-check";

interface DeliverablesPageFeatureProps {
  locale?: Locale;
}

/** What a client gets, one piece at a time. The lost customer check comes first, the rough calculator under it. */
export function DeliverablesPageFeature({ locale = "en" }: DeliverablesPageFeatureProps) {
  return (
    <div lang={locale} className={cn(brandFont.className, "relative text-[17px] leading-normal")}>
      <Header locale={locale} tone="onDark" translatedPath="/deliverables" />
      <main>
        <LostCustomerCheckSection locale={locale} />
        <CalculatorSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}

export default DeliverablesPageFeature;
