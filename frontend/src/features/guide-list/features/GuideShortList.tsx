import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { ToolIcon } from "@/components/site/ToolIcon";
import {
  comingSoonLabel,
  GUIDE_SLUGS,
  guideCatalog,
  guidePath,
  isLive,
  type GuideSlug,
} from "@/constants/guides";
import type { Locale } from "@/lib/locale";

/** "Claude + Gmail" becomes "Gmail": the heading above the list already says Claude. */
function toolOf(slug: GuideSlug): string {
  return guideCatalog[slug].name.replace("Claude + ", "");
}

interface GuideShortListProps {
  locale: Locale;
  title: string;
}

/** One quiet line per guide. The ones still to come share a single line at the end. */
export function GuideShortList({ locale, title }: GuideShortListProps) {
  const live = GUIDE_SLUGS.filter(isLive);
  const comingSoon = GUIDE_SLUGS.filter((slug) => !isLive(slug));

  return (
    <section className="gutter pt-12 pb-20">
      <h2 className="flex items-center gap-2 pb-4 text-[17px] font-bold">
        <ToolIcon tool="Claude" size={18} />
        {title}
      </h2>
      <ul className="border-y border-line">
        {live.map((slug) => (
          <li key={slug} className="border-line not-first:border-t">
            <Link
              href={guidePath(locale, slug)}
              className="group grid grid-cols-[24px_minmax(0,1fr)_20px] items-center gap-x-4 gap-y-0.5 py-4 desk:grid-cols-[24px_200px_minmax(0,1fr)_20px]"
            >
              <ToolIcon tool={toolOf(slug)} size={24} />
              <span className="heading text-[21px] leading-[1.2] group-hover:text-[#A3431A]">
                {toolOf(slug)}
              </span>
              <span className="col-start-2 row-start-2 text-[17px] leading-[1.45] desk:col-start-3 desk:row-start-1">
                {guideCatalog[slug].summary[locale]}
              </span>
              <ChevronRight
                aria-hidden
                strokeWidth={2.5}
                className="col-start-3 row-span-2 row-start-1 size-5 transition-transform duration-200 ease-out-soft group-hover:translate-x-1 motion-reduce:transition-none desk:col-start-4 desk:row-span-1"
              />
            </Link>
          </li>
        ))}
      </ul>
      {comingSoon.length > 0 && (
        <p className="pt-4 text-[15px] text-ink/80">
          {comingSoonLabel[locale]}: {comingSoon.map(toolOf).join(", ")}
        </p>
      )}
    </section>
  );
}
