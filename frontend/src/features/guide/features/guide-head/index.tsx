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
      <div className="pt-8 pb-9 desk:self-center">
        <h1 className="heading text-[clamp(36px,4.2vw,58px)] leading-none">
          <GuideName name={name} iconSize={42} className="gap-x-3 gap-y-1" />
        </h1>
        <p className="heading mt-3 text-[clamp(21px,1.9vw,26px)] leading-[1.15]">{summary[locale]}</p>
        <p className="mt-2.5 max-w-[36em] text-[17px] leading-normal">{lead}</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] leading-[1.6]">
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
          className="block aspect-[4/3] w-full object-cover object-bottom desk:aspect-[16/10] desk:object-[50%_55%]"
        />
      </div>
    </div>
  );
}

export default GuideHead;
