import Image from "next/image";
import { GuideName } from "@/components/site/GuideName";
import { guideCatalog, type GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import type { GuideContent } from "../../constants";

interface GuideHeadProps {
  locale: Locale;
  slug: GuideSlug;
  content: Pick<GuideContent, "lead" | "meta">;
}

export function GuideHead({ locale, slug, content: { lead, meta } }: GuideHeadProps) {
  const { name, summary, image, imageAlt } = guideCatalog[slug];

  return (
    <div className="gutter grid items-end gap-x-6 bg-mint desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="pt-12 pb-16">
        <h1 className="heading text-[clamp(48px,6.2vw,84px)] leading-none">
          <GuideName name={name} iconSize={58} className="gap-x-4 gap-y-1.5" />
        </h1>
        <p className="heading mt-[18px] text-[clamp(26px,2.6vw,34px)] leading-[1.15]">{summary[locale]}</p>
        <p className="mt-4 max-w-[28em] text-[21px] leading-normal">{lead}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[17px] leading-[1.6]">
          {meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
      </div>
      {/* Bleeds to the screen edge and fades into the mint on the left. */}
      <div className="-mx-[clamp(20px,5vw,64px)] self-end desk:ml-0 desk:[mask-image:linear-gradient(90deg,transparent_0,#000_22%)]">
        <Image
          src={image}
          alt={imageAlt[locale]}
          unoptimized
          preload
          className="block aspect-[4/3] w-full object-cover object-bottom desk:aspect-square"
        />
      </div>
    </div>
  );
}

export default GuideHead;
