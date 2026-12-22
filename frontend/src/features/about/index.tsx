import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import type { Locale } from "@/lib/locale";
import { aboutCopy, journey } from "./constants";
import { ClosingSection } from "./features/ClosingSection";
import { HelloSection } from "./features/HelloSection";
import { JourneySection } from "./features/JourneySection";
import { StorySection } from "./features/StorySection";
import { WorksSection } from "./features/WorksSection";

interface AboutPageFeatureProps {
  locale: Locale;
}

export function AboutPageFeature({ locale }: AboutPageFeatureProps) {
  const copy = aboutCopy[locale];

  return (
    <>
      <div className="bg-mint">
        <SiteHeader locale={locale} />
      </div>
      <main>
        <HelloSection copy={copy.hello} />
        <StorySection copy={copy.story} />
        <JourneySection title={copy.journeyTitle} stops={journey[locale]} />
        <WorksSection locale={locale} copy={copy.works} />
        <ClosingSection locale={locale} copy={copy.closing} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export default AboutPageFeature;
