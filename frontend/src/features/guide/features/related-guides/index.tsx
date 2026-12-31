import type { GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { GuideTile } from "./features/GuideTile";

interface RelatedGuidesProps {
  title: string;
  slugs: GuideSlug[];
  locale: Locale;
}

export function RelatedGuides({ title, slugs, locale }: RelatedGuidesProps) {
  return (
    <section className="gutter bg-mint pt-12 pb-14">
      <h2 className="heading mb-5 text-[clamp(28px,3vw,38px)] leading-none">{title}</h2>
      <div className={`grid gap-6 ${slugs.length > 2 ? "desk:grid-cols-3" : "desk:grid-cols-2"}`}>
        {slugs.map((slug) => (
          <GuideTile key={slug} locale={locale} slug={slug} />
        ))}
      </div>
    </section>
  );
}

export default RelatedGuides;
