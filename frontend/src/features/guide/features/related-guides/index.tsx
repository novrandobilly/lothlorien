import { GuideTile } from "@/components/site/GuideTile";
import type { GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";

interface RelatedGuidesProps {
  title: string;
  slugs: GuideSlug[];
  locale: Locale;
}

export function RelatedGuides({ title, slugs, locale }: RelatedGuidesProps) {
  return (
    <section className="gutter bg-mint pt-[72px] pb-20">
      <h2 className="heading mb-7 text-[clamp(36px,4.4vw,54px)] leading-none">{title}</h2>
      <div className="grid gap-6 desk:grid-cols-3">
        {slugs.map((slug) => (
          <GuideTile key={slug} locale={locale} slug={slug} />
        ))}
      </div>
    </section>
  );
}

export default RelatedGuides;
