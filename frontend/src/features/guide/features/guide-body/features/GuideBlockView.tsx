import Image from "next/image";
import type { GuideBlock, guideCopy } from "../../../constants";
import { PromptActions } from "./PromptActions";

/** The border keeps a white screenshot apart from the white page. */
const SCREENSHOT_CLASS = "h-auto rounded-2xl border-2 border-line";

interface GuideBlockViewProps {
  block: GuideBlock;
  copy: (typeof guideCopy)["id"];
}

export function GuideBlockView({ block, copy }: GuideBlockViewProps) {
  switch (block.type) {
    case "text":
      return <p className="mt-2.5 text-[17px] leading-[1.6]">{block.text}</p>;

    case "heading":
      return <h3 className="heading mt-8 text-[21px] leading-[1.15]">{block.text}</h3>;

    case "list":
      return (
        <ul className="mt-2.5 grid list-disc gap-1 pl-5 text-[17px] leading-[1.55]">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="mt-4 grid gap-4">
          {block.items.map(({ title, text, image }, index) => (
            <li key={title} className="flex gap-3.5">
              <span
                aria-hidden
                className="heading grid size-8 flex-none place-items-center rounded-full bg-mint text-[17px]"
              >
                {index + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-[17px] leading-[1.5] font-extrabold">{title}</h3>
                <p className="text-[17px] leading-[1.55]">{text}</p>
                {image && (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    unoptimized
                    className={`mt-3 mb-2 w-full ${SCREENSHOT_CLASS}`}
                    // Screenshots are twice their real size. Never blow a small one up.
                    style={{ maxWidth: Math.min(680, image.src.width / 2) }}
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      );

    case "quick-start":
      return (
        <div className="pt-3 pb-1">
          <p className="mb-2 text-[17px] leading-[1.5] font-bold">{block.intro}</p>
          <ol className="list-decimal pl-5 text-[17px] leading-[1.6]">
            {block.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="my-3.5 rounded-2xl bg-white px-4 py-3.5 text-base leading-[1.55] break-words whitespace-pre-line">
            {block.prompt}
          </p>
          <PromptActions prompt={block.prompt} copy={copy} />
        </div>
      );

    case "screenshot":
      return (
        <figure className="my-6 max-w-[680px]">
          {block.image ? (
            <Image
              src={block.image}
              alt={block.alt}
              unoptimized
              className={`w-full ${SCREENSHOT_CLASS}`}
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[20px] bg-mint-soft px-6 text-center text-base font-bold">
              {block.alt}
            </div>
          )}
          <figcaption className="pt-2 text-[15px] leading-[1.45]">{block.caption}</figcaption>
        </figure>
      );

    case "prompt":
      return (
        <div className="my-5 rounded-[20px] bg-mint-soft px-5 py-5 sm:px-6">
          <h3 className="heading mb-1.5 text-[19px]">{block.title}</h3>
          <p className="mb-3.5 text-base leading-[1.55] break-words whitespace-pre-line">
            {block.prompt}
          </p>
          <PromptActions prompt={block.prompt} copy={copy} />
        </div>
      );
  }
}
