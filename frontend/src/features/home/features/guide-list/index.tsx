import { GuideName } from "@/components/site/GuideName";
import type { Locale } from "@/lib/locale";
import { guideListCopy } from "./constants";

interface GuideListSectionProps {
  locale: Locale;
}

export function GuideListSection({ locale }: GuideListSectionProps) {
  const { title, text, guides } = guideListCopy[locale];

  return (
    <section
      id="semua-guide"
      className="gutter grid items-start gap-x-[72px] gap-y-10 bg-white py-[88px] desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <h2 className="heading mb-3.5 text-[clamp(40px,4.8vw,60px)] leading-none">{title}</h2>
        <p className="max-w-[22em] text-xl leading-normal">{text}</p>
      </div>
      <ul>
        {guides.map(({ name, status }) => (
          <li
            key={name}
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t-2 border-line py-[18px]"
          >
            <span className="heading flex-[1_1_240px] text-[27px] leading-[1.1]">
              <GuideName name={name} iconSize={28} />
            </span>
            <span className="text-lg">{status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default GuideListSection;
