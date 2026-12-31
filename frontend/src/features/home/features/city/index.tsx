import type { Locale } from "@/lib/locale";
import { tools, cityCopy, defaultToolIndex } from "./constants";
import { CityExplorer } from "./features/CityExplorer";

interface CitySectionProps {
  locale: Locale;
}

export function CitySection({ locale }: CitySectionProps) {
  return (
    <CityExplorer
      locale={locale}
      tools={tools[locale]}
      copy={cityCopy[locale]}
      initialIndex={defaultToolIndex}
    />
  );
}

export default CitySection;
