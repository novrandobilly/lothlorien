import { GuideName } from "@/components/site/GuideName";
import { PillLink } from "@/components/site/PillLink";
import { WHATSAPP_URL } from "@/constants/contact";
import { publishedGuidePaths } from "@/constants/guides";
import type { Business, cityCopy } from "../constants";

interface GuideCardProps {
  business: Business;
  copy: (typeof cityCopy)["id"];
}

export function GuideCard({ business, copy }: GuideCardProps) {
  const path = publishedGuidePaths[business.guide];

  return (
    <section id="guide" className="gutter bg-mint-city pt-2 pb-[clamp(56px,7vw,88px)]">
      <div
        aria-live="polite"
        className="grid items-end gap-x-16 gap-y-8 rounded-[32px] bg-white p-[clamp(28px,4.4vw,60px)] desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
      >
        <h2 className="heading text-[clamp(38px,4.6vw,60px)] leading-[1.02] text-balance">
          {business.complaint}
        </h2>
        <div className="border-t-3 border-line pt-6 desk:border-t-0 desk:border-l-3 desk:pt-0 desk:pl-9">
          <p className="heading text-[30px] leading-[1.15]">
            <GuideName name={business.guide} iconSize={32} />
          </p>
          <p className="mt-2 mb-6 text-[19px]">{business.status}</p>
          {path ? (
            <PillLink href={path}>{copy.read}</PillLink>
          ) : (
            <a
              href={WHATSAPP_URL}
              className="text-[19px] font-extrabold underline underline-offset-[6px] hover:text-[#A3431A]"
            >
              {copy.request}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
