import Image from "next/image";
import Link from "next/link";
import { GuideName } from "@/components/site/GuideName";
import { publishedGuidePaths } from "@/constants/guides";
import type { RelatedGuide } from "@/content/guides";
import { localePath, type Locale } from "@/lib/locale";

interface RelatedGuidesProps {
  title: string;
  guides: RelatedGuide[];
  locale: Locale;
}

export function RelatedGuides({ title, guides, locale }: RelatedGuidesProps) {
  return (
    <section className="gutter bg-mint pt-[72px] pb-20">
      <h2 className="heading mb-7 text-[clamp(36px,4.4vw,54px)] leading-none">{title}</h2>
      <div className="grid gap-6 desk:grid-cols-3">
        {guides.map(({ name, text, status, image }) => (
          <Link
            key={name}
            // Guides that are not out yet lead to the list that shows where they stand.
            href={localePath(locale, publishedGuidePaths[name] ?? "/#semua-guide")}
            className="block overflow-hidden rounded-[28px] bg-white transition-transform duration-200 ease-out-soft active:scale-[.98] motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5"
          >
            <Image
              src={image}
              alt=""
              unoptimized
              className="block aspect-[4/3] w-full object-cover"
            />
            <div className="px-6 pt-[22px] pb-[26px]">
              <h3 className="heading text-2xl leading-[1.2]">
                <GuideName name={name} iconSize={24} />
              </h3>
              <p className="mt-2.5 text-lg leading-normal">{text}</p>
              <p className="mt-3 text-base font-extrabold">{status}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default RelatedGuides;
