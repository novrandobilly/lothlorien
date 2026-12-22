import { GuideTile } from "@/components/site/GuideTile";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { GUIDE_SLUGS } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { guideListPageCopy } from "./constants";

interface GuideListPageFeatureProps {
  locale: Locale;
}

export function GuideListPageFeature({ locale }: GuideListPageFeatureProps) {
  const { title, text } = guideListPageCopy[locale];

  return (
    <div className="bg-mint">
      <SiteHeader locale={locale} />
      <main className="gutter pt-12 pb-24">
        <h1 className="heading text-[clamp(48px,6.2vw,84px)] leading-none">{title}</h1>
        <p className="mt-4 max-w-[32em] text-[21px] leading-normal">{text}</p>
        <div className="mt-11 grid gap-6 sm:grid-cols-2 desk:grid-cols-3">
          {GUIDE_SLUGS.map((slug) => (
            <GuideTile key={slug} locale={locale} slug={slug} headingLevel="h2" />
          ))}
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

export default GuideListPageFeature;
