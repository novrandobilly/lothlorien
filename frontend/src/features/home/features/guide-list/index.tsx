import { GuideRow } from "@/components/site/GuideRow";
import { PillLink } from "@/components/site/PillLink";
import { GUIDE_SLUGS } from "@/constants/guides";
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
          <GuideRow key={slug} locale={locale} slug={slug} />
        ))}
      </ul>
    </section>
  );
}

export default GuideListSection;
