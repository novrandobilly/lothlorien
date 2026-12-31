import Image from "next/image";
import cityImage from "@/assets/city/kota-siang.webp";
import { GuideRow } from "@/components/site/GuideRow";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { GUIDE_SLUGS } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { guideListPageCopy } from "./constants";

interface GuideListPageFeatureProps {
  locale: Locale;
}

export function GuideListPageFeature({ locale }: GuideListPageFeatureProps) {
  const { title, text, imageAlt } = guideListPageCopy[locale];

  return (
    <>
      <div className="bg-mint-city">
        <SiteHeader locale={locale} />
      </div>
      <main className="bg-white">
        <div className="bg-mint-city">
          <div className="gutter relative z-10 pt-10">
            <h1 className="heading text-[clamp(46px,5.4vw,74px)] leading-none">{title}</h1>
            <p className="mt-4 max-w-[36em] text-xl leading-normal text-pretty">{text}</p>
          </div>
          {/* The top of the image is empty sky, so on a wide screen the text may stand in it. */}
          <Image
            src={cityImage}
            alt={imageAlt}
            unoptimized
            preload
            className="block aspect-[2/1] w-full object-cover object-[0%_60%] sm:aspect-[4/1] desk:-mt-[2vw]"
          />
        </div>
        <ul className="gutter grid gap-x-14 pt-12 pb-20 desk:grid-cols-2">
          {GUIDE_SLUGS.map((slug) => (
            <GuideRow key={slug} locale={locale} slug={slug} />
          ))}
        </ul>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export default GuideListPageFeature;
