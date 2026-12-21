import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import type { Guide } from "@/content/guides";
import type { Locale } from "@/lib/locale";
import { guideCopy } from "./constants";
import { GuideBody } from "./features/guide-body";
import { GuideHead } from "./features/guide-head";
import { RelatedGuides } from "./features/related-guides";

interface GuidePageFeatureProps {
  locale: Locale;
  guide: Guide;
}

export function GuidePageFeature({ locale, guide }: GuidePageFeatureProps) {
  const copy = guideCopy[locale];

  return (
    <>
      <div className="bg-mint">
        <SiteHeader locale={locale} />
      </div>
      <main>
        <GuideHead guide={guide} />
        <GuideBody guide={guide} copy={copy} />
        <RelatedGuides title={copy.related} guides={guide.related} locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export default GuidePageFeature;
