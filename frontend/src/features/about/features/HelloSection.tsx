import Image from "next/image";
import portrait from "@/assets/academy/strategic-ai-collaboration/hero-portrait.png";
import carImage from "@/assets/city/mobil.webp";
import { Road } from "@/components/site/Road";
import type { aboutCopy } from "../constants";

interface HelloSectionProps {
  copy: (typeof aboutCopy)["id"]["hello"];
}

/** The photo stands along the road like a building in the city, with a bubble that names it. */
export function HelloSection({ copy: { title, text, bubble, photoAlt } }: HelloSectionProps) {
  return (
    <section className="relative overflow-hidden bg-mint">
      <Road className="absolute inset-x-0 bottom-7 h-14" />
      <Image
        src={carImage}
        alt=""
        unoptimized
        className="absolute bottom-10 left-[clamp(20px,5vw,64px)] h-auto w-[120px] desk:w-[150px]"
      />
      <div className="gutter relative grid items-center gap-x-16 gap-y-10 pt-10 desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="desk:pb-32">
          <h1 className="heading text-[clamp(46px,6.2vw,84px)] leading-none">{title}</h1>
          <p className="mt-5 max-w-[27em] text-[21px] leading-normal text-pretty">{text}</p>
        </div>
        <div className="relative mb-[58px] w-[min(62vw,360px)] justify-self-end pt-12 desk:justify-self-center">
          <p className="heading absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-full border-2 border-ink bg-white px-5 py-1.5 text-lg whitespace-nowrap shadow-[0_4px_0_var(--color-ink)] after:absolute after:-bottom-[9px] after:left-1/2 after:size-3.5 after:-translate-x-1/2 after:rotate-45 after:border-r-2 after:border-b-2 after:border-ink after:bg-white">
            {bubble}
          </p>
          <Image
            src={portrait}
            alt={photoAlt}
            preload
            sizes="(min-width: 901px) 360px, 62vw"
            className="block aspect-[4/5] w-full rounded-[28px] border-[6px] border-white object-cover"
          />
        </div>
      </div>
    </section>
  );
}
