import Image from "next/image";
import type { GuideBlock, guideCopy } from "../../../constants";
import { CopyPromptButton } from "./CopyPromptButton";

interface GuideBlockViewProps {
  block: GuideBlock;
  copy: (typeof guideCopy)["id"];
}

export function GuideBlockView({ block, copy }: GuideBlockViewProps) {
  switch (block.type) {
    case "text":
      return <p className="mt-3.5 text-xl leading-[1.7]">{block.text}</p>;

    case "heading":
      return <h3 className="heading mt-12 text-[27px] leading-[1.15]">{block.text}</h3>;

    case "list":
      return (
        <ul className="mt-3.5 grid list-disc gap-1.5 pl-6 text-xl leading-[1.6]">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="mt-6 grid gap-6">
          {block.items.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4">
              <span
                aria-hidden
                className="heading grid size-10 flex-none place-items-center rounded-full bg-mint text-xl"
              >
                {index + 1}
              </span>
              <div className="pt-1">
                <h3 className="text-xl leading-[1.5] font-extrabold">{title}</h3>
                <p className="mt-0.5 text-xl leading-[1.6]">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "quick-start":
      return (
        <div className="mt-4 rounded-3xl bg-peach px-7 py-[26px]">
          <p className="mb-3.5 text-[19px] leading-[1.55] font-bold">{block.intro}</p>
          <ol className="list-decimal pl-6 text-xl leading-[1.7]">
            {block.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="my-4 rounded-2xl bg-white px-[18px] py-4 text-lg leading-[1.55] break-words whitespace-pre-line">
            {block.prompt}
          </p>
          <CopyPromptButton prompt={block.prompt} label={copy.copyPrompt} doneLabel={copy.copied} />
        </div>
      );

    case "screenshot":
      return (
        <figure className="my-8">
          {block.image ? (
            <Image src={block.image} alt={block.alt} className="h-auto w-full rounded-[20px]" />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[20px] bg-mint-soft px-6 text-center text-[17px] font-bold">
              {block.alt}
            </div>
          )}
          <figcaption className="pt-3 text-[17px] leading-[1.45]">{block.caption}</figcaption>
        </figure>
      );

    case "prompt":
      return (
        <div className="my-8 rounded-3xl bg-mint-soft px-[30px] py-7">
          <h3 className="heading mb-2.5 text-2xl">{block.title}</h3>
          <p className="mb-5 text-[19px] leading-[1.6] break-words whitespace-pre-line">
            {block.prompt}
          </p>
          <CopyPromptButton prompt={block.prompt} label={copy.copyPrompt} doneLabel={copy.copied} />
        </div>
      );
  }
}
