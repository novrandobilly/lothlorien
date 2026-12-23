import Image from "next/image";
import photo from "@/assets/about/billy.webp";
import type { aboutCopy } from "../constants";

interface HelloSectionProps {
  copy: (typeof aboutCopy)["id"]["hello"];
}

export function HelloSection({ copy: { title, text, photoAlt } }: HelloSectionProps) {
  return (
    <section className="gutter grid items-center gap-x-16 gap-y-9 bg-mint pt-10 pb-14 desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div>
        <h1 className="heading text-[clamp(46px,5.6vw,76px)] leading-none">{title}</h1>
        <p className="mt-5 max-w-[27em] text-[21px] leading-normal text-pretty">{text}</p>
      </div>
      <Image
        src={photo}
        alt={photoAlt}
        preload
        sizes="(min-width: 901px) 360px, 320px"
        className="block h-auto w-full max-w-[320px] rounded-[28px] desk:max-w-[360px] desk:justify-self-end"
      />
    </section>
  );
}
