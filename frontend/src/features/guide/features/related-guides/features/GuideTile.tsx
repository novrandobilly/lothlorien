import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { guideCatalog, guidePath, type GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { GuideName } from "@/components/site/GuideName";

interface GuideTileProps {
  locale: Locale;
  slug: GuideSlug;
}

export function GuideTile({ locale, slug }: GuideTileProps) {
  const { name, summary, image } = guideCatalog[slug];

  return (
    <Link
      href={guidePath(locale, slug)}
      className="flex flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-200 ease-out-soft active:scale-[.98] motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5"
    >
      <Image src={image} alt="" unoptimized className="block aspect-[4/3] max-h-[340px] w-full object-cover object-[50%_65%]" />
      <div className="flex flex-1 items-center justify-between gap-4 px-6 pt-5 pb-6">
        <div>
          <h3 className="heading text-[22px] leading-[1.2]">
            <GuideName name={name} iconSize={24} className="gap-x-2 gap-y-1" />
          </h3>
          <p className="mt-1.5 text-lg leading-snug text-pretty">{summary[locale]}</p>
        </div>
        <ChevronRight aria-hidden className="size-7 flex-none" strokeWidth={2.5} />
      </div>
    </Link>
  );
}
