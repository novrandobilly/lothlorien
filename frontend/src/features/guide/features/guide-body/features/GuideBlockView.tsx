import Image from "next/image";
import type { GuideBlock } from "@/content/guides";
import type { guideCopy } from "../../../constants";
import { CopyPromptButton } from "./CopyPromptButton";

interface GuideBlockViewProps {
  block: GuideBlock;
  copy: (typeof guideCopy)["id"];
}

export function GuideBlockView({ block, copy }: GuideBlockViewProps) {
  switch (block.type) {
    case "text":
      return <p className="mt-3.5 text-xl leading-[1.7]">{block.text}</p>;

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
        <figure className="mt-8">
          {block.image ? (
            <Image src={block.image} alt={block.alt} className="h-auto w-full rounded-[20px]" />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[20px] bg-mint-soft text-[17px] font-bold">
              {block.alt}
            </div>
          )}
          <figcaption className="pt-3 text-[17px] leading-[1.45]">{block.caption}</figcaption>
        </figure>
      );

    case "prompt":
      return (
        <div className="mt-8 rounded-3xl bg-mint-soft px-[30px] py-7">
          <h3 className="heading mb-2.5 text-2xl">{block.title}</h3>
          <p className="mb-5 text-[19px] leading-[1.6] break-words whitespace-pre-line">
            {block.prompt}
          </p>
          <CopyPromptButton prompt={block.prompt} label={copy.copyPrompt} doneLabel={copy.copied} />
        </div>
      );
  }
}
