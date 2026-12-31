import { GuideName } from "@/components/site/GuideName";
import { PillLink } from "@/components/site/PillLink";
import { comingSoonLabel, guideCatalog, guidePath, isLive } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import type { Tool, cityCopy } from "../constants";
import { ArrowButton } from "./ArrowButton";

interface GuideCardProps {
  locale: Locale;
  tool: Tool;
  copy: (typeof cityCopy)["id"];
  onPrevious?: () => void;
  onNext?: () => void;
}

export function GuideCard({ locale, tool, copy, onPrevious, onNext }: GuideCardProps) {
  const { name, summary } = guideCatalog[tool.guide];

  return (
    // Lets clicks through to the city beside the card.
    <section
      id="guide"
      className="gutter pointer-events-none relative z-10 pt-2 pb-7 wide:-mt-[2.2vw] wide:pt-0"
    >
      <div
        aria-live="polite"
        className="pointer-events-auto ml-auto grid items-center gap-x-7 gap-y-3.5 rounded-[28px] bg-white px-5 py-5 desk:max-w-[760px] desk:grid-cols-[minmax(0,1fr)_350px] desk:px-7"
      >
        <h2 className="heading text-[24px] leading-[1.12] text-balance desk:text-[26px]">
          {tool.complaint}
        </h2>
        <div className="border-t-3 border-line pt-3.5 desk:border-t-0 desk:border-l-3 desk:pt-0 desk:pl-6">
          <p className="heading text-[22px] leading-[1.15]">
            <GuideName name={name} iconSize={24} className="gap-x-2 gap-y-1" />
          </p>
          <p className="mt-0.5 text-base">{summary[locale]}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1 gap-y-2">
            {isLive(tool.guide) ? (
              <PillLink href={guidePath(locale, tool.guide)} size="small">
                {copy.view}
              </PillLink>
            ) : (
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-full bg-mist px-5 py-2.5 text-[17px] font-extrabold"
              >
                {comingSoonLabel[locale]}
              </button>
            )}
            <div className="ml-auto flex gap-2">
              <ArrowButton label={copy.previous} onClick={onPrevious}>
                ‹
              </ArrowButton>
              <ArrowButton label={copy.next} onClick={onNext}>
                ›
              </ArrowButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
