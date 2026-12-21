import type { Guide } from "@/content/guides";
import type { guideCopy } from "../../constants";
import { ContentsNav } from "./features/ContentsNav";
import { GuideBlockView } from "./features/GuideBlockView";
import { GuideStep } from "./features/GuideStep";
import { Requirements } from "./features/Requirements";
import { UpdateHistory } from "./features/UpdateHistory";

interface GuideBodyProps {
  guide: Pick<Guide, "requirements" | "sections" | "updates">;
  copy: (typeof guideCopy)["id"];
}

export function GuideBody({ guide: { requirements, sections, updates }, copy }: GuideBodyProps) {
  return (
    <div className="gutter grid justify-center gap-x-[72px] gap-y-10 bg-white pt-[72px] pb-24 desk:grid-cols-[260px_minmax(0,680px)]">
      <aside className="self-start desk:sticky desk:top-6">
        <Requirements title={copy.requirements} items={requirements} />
        <ContentsNav title={copy.contents} sections={sections} />
      </aside>
      <article className="min-w-0">
        {sections.map(({ id, title, blocks }) => (
          <GuideStep key={id} id={id} title={title}>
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
