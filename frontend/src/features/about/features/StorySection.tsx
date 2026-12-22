import Image from "next/image";
import photo from "@/assets/academy/strategic-ai-collaboration/closing-letter.png";
import type { aboutCopy } from "../constants";

interface StorySectionProps {
  copy: (typeof aboutCopy)["id"]["story"];
}

export function StorySection({ copy: { title, paragraphs, photoAlt } }: StorySectionProps) {
  return (
    <section className="gutter grid items-center gap-x-[72px] gap-y-10 bg-white py-20 desk:grid-cols-2">
      <Image
        src={photo}
        alt={photoAlt}
        sizes="(min-width: 901px) 50vw, 100vw"
        className="aspect-[3/2] w-full rounded-[28px] object-cover desk:order-last"
      />
      <div>
        <h2 className="heading mb-5 text-[clamp(36px,4vw,54px)] leading-[1.02] text-balance">
          {title}
        </h2>
        <div className="grid max-w-[34em] gap-4 text-[19px] leading-[1.6]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
