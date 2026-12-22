import Image from "next/image";
import type { Locale } from "@/lib/locale";
import type { Work } from "../constants";

/** Both start at the top of the screenshot and run out of the frame at the bottom. */
const FRAMES: Record<Work["frame"], string> = {
  page: "w-[88%] rounded-t-xl",
  phone: "w-[42%] rounded-t-[22px] border-4 border-b-0 border-ink",
};

interface WorkCardProps {
  locale: Locale;
  work: Work;
  visit: string;
}

export function WorkCard({ locale, work: { name, text, image, frame, url }, visit }: WorkCardProps) {
  return (
    <article>
      <div className="flex aspect-[16/9] items-start justify-center overflow-hidden rounded-[28px] bg-mint pt-[7%]">
        <Image
          src={image}
          alt=""
          sizes="(min-width: 640px) 45vw, 90vw"
          className={`h-auto ${FRAMES[frame]}`}
        />
      </div>
      <h3 className="heading mt-4 text-[27px] leading-[1.15]">{name[locale]}</h3>
      <p className="mt-1 max-w-[32em] text-[19px] leading-normal">{text[locale]}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="mt-1.5 inline-block py-1 text-lg font-extrabold underline underline-offset-4 hover:text-[#A3431A]"
        >
          {visit}
        </a>
      )}
    </article>
  );
}
