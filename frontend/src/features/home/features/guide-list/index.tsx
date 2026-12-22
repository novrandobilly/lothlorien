import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { GuideName } from "@/components/site/GuideName";
import { PillLink } from "@/components/site/PillLink";
import { GUIDE_SLUGS, guideCatalog, guidePath } from "@/constants/guides";
import { localePath, type Locale } from "@/lib/locale";
import { guideListCopy } from "./constants";

interface GuideListSectionProps {
  locale: Locale;
}

export function GuideListSection({ locale }: GuideListSectionProps) {
  const { title, text, all } = guideListCopy[locale];

  return (
    <section
      id="semua-guide"
      className="gutter grid items-start gap-x-[72px] gap-y-10 bg-white py-[88px] desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <h2 className="heading mb-4 text-[clamp(36px,4vw,54px)] leading-[1.02] text-balance">
          {title}
        </h2>
        <p className="mb-7 max-w-[24em] text-xl leading-normal">{text}</p>
        <PillLink href={localePath(locale, "/guide")}>{all}</PillLink>
      </div>
      <ul className="border-b-2 border-line">
        {GUIDE_SLUGS.map((slug) => (
          <li key={slug} className="border-t-2 border-line">
            <Link
              href={guidePath(locale, slug)}
              className="group flex items-center justify-between gap-x-5 py-4 hover:text-[#A3431A]"
            >
              <span>
                <span className="heading block text-[21px] leading-[1.1] sm:text-[27px]">
                  <GuideName
                    name={guideCatalog[slug].name}
                    iconSize={26}
                    className="gap-x-2 gap-y-1 sm:gap-x-2.5"
                  />
                </span>
                <span className="mt-1 block text-lg leading-snug">
                  {guideCatalog[slug].summary[locale]}
                </span>
              </span>
              <ChevronRight
                aria-hidden
                strokeWidth={2.5}
                className="size-8 flex-none transition-transform duration-200 ease-out-soft group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default GuideListSection;
