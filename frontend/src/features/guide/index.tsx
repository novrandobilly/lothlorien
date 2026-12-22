import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import type { GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { guideCopy, type GuideContent } from "./constants";
import { GuideBody } from "./features/guide-body";
import { GuideHead } from "./features/guide-head";
import { RelatedGuides } from "./features/related-guides";

interface GuidePageFeatureProps {
  locale: Locale;
  slug: GuideSlug;
  content: GuideContent;
}

/** The layout the guide pages share. */
export function GuidePageFeature({ locale, slug, content }: GuidePageFeatureProps) {
  const copy = guideCopy[locale];

  return (
    <>
      <div className="bg-mint">
        <SiteHeader locale={locale} />
      </div>
      <main>
        <GuideHead locale={locale} slug={slug} content={content} />
        <GuideBody content={content} copy={copy} />
        <RelatedGuides title={copy.related} slugs={content.related} locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export default GuidePageFeature;
