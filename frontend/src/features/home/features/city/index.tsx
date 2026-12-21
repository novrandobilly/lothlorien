import type { Locale } from "@/lib/locale";
import { businesses, cityCopy, defaultBusinessIndex } from "./constants";
import { CityExplorer } from "./features/CityExplorer";

interface CitySectionProps {
  locale: Locale;
}

export function CitySection({ locale }: CitySectionProps) {
  return (
    <CityExplorer
      businesses={businesses[locale]}
      copy={cityCopy[locale]}
      initialIndex={defaultBusinessIndex}
    />
  );
}

export default CitySection;
