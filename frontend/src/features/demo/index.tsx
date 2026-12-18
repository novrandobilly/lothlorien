import type { BusinessId } from "@/components/retention/types";
import { brandFont } from "@/constants/typography";
import type { Locale } from "@/lib/i18n";
import { DemoPlayer } from "./features/DemoPlayer";

interface DemoPageFeatureProps {
  locale?: Locale;
  business?: BusinessId;
}

export function DemoPageFeature({ locale = "en", business = "tennis" }: DemoPageFeatureProps) {
  return (
    <div lang={locale} className={brandFont.className}>
      <DemoPlayer locale={locale} initialBusiness={business} />
    </div>
  );
}

export default DemoPageFeature;
