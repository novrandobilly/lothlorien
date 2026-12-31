import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import type { Locale } from "@/lib/locale";
import { aboutCopy } from "./constants";
import { HelloSection } from "./features/HelloSection";
import { StorySection } from "./features/StorySection";

interface AboutPageFeatureProps {
  locale: Locale;
}

/** Two sections and one photo: the owner asked to keep this page simple. */
export function AboutPageFeature({ locale }: AboutPageFeatureProps) {
  const { hello, story } = aboutCopy[locale];

  return (
    <>
      <div className="bg-mint">
        <SiteHeader locale={locale} />
      </div>
      <main>
        <HelloSection copy={hello} />
        <StorySection locale={locale} copy={story} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export default AboutPageFeature;
