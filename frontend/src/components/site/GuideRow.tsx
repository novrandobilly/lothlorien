import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { guideCatalog, guidePath, type GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { GuideName } from "./GuideName";

interface GuideRowProps {
  locale: Locale;
  slug: GuideSlug;
}

/** One guide in a plain list. Draws only the line above itself. */
export function GuideRow({ locale, slug }: GuideRowProps) {
  const { name, summary } = guideCatalog[slug];

  return (
    <li className="border-t-2 border-line">
      <Link
        href={guidePath(locale, slug)}
        className="group flex items-center justify-between gap-x-5 py-4 hover:text-[#A3431A]"
      >
        <span>
          <span className="heading block text-[21px] leading-[1.1] sm:text-[27px]">
            <GuideName name={name} iconSize={26} className="gap-x-2 gap-y-1 sm:gap-x-2.5" />
          </span>
          <span className="mt-1 block text-lg leading-snug">{summary[locale]}</span>
        </span>
        <ChevronRight
          aria-hidden
          strokeWidth={2.5}
          className="size-8 flex-none transition-transform duration-200 ease-out-soft group-hover:translate-x-1 motion-reduce:transition-none"
        />
      </Link>
    </li>
  );
}
