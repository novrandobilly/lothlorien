import type { GuideContent, guideCopy } from "../../constants";
import { ContentsNav } from "./features/ContentsNav";
import { GuideBlockView } from "./features/GuideBlockView";
import { GuideStep } from "./features/GuideStep";
import { Requirements } from "./features/Requirements";
import { UpdateHistory } from "./features/UpdateHistory";

interface GuideBodyProps {
  content: Pick<GuideContent, "requirements" | "sections" | "updates">;
  copy: (typeof guideCopy)["id"];
}

export function GuideBody({ content: { requirements, sections, updates }, copy }: GuideBodyProps) {
  return (
    <div className="gutter grid justify-center gap-x-12 gap-y-8 bg-white pt-10 pb-16 desk:grid-cols-[240px_minmax(0,880px)]">
      <aside className="self-start desk:sticky desk:top-6">
        <Requirements title={copy.requirements} items={requirements} />
        <ContentsNav title={copy.contents} sections={sections} />
      </aside>
      <article className="min-w-0">
        {sections.map(({ id, title, blocks }) => (
          <GuideStep key={id} id={id} title={title} optional={blocks[0]?.type === "quick-start"}>
            {blocks.map((block, index) => (
              <GuideBlockView key={index} block={block} copy={copy} />
            ))}
          </GuideStep>
        ))}
        <UpdateHistory title={copy.updates} updates={updates} />
      </article>
    </div>
  );
}

export default GuideBody;
