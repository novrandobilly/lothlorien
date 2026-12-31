import { ChevronRight } from "lucide-react";

interface GuideStepProps {
  id: string;
  title: string;
  /** A section readers may skip: a green card, folded at first. */
  optional?: boolean;
  children: React.ReactNode;
}

/**
 * One stop on the line, which folds. Open at first, unless it is optional. Steps touch each other, so their left borders
 * read as one line.
 */
export function GuideStep({ id, title, optional = false, children }: GuideStepProps) {
  return (
    <section className="relative border-l-3 border-line pt-11 pb-1 pl-7 first:pt-0 desk:pl-10">
      <details
        open={!optional}
        className={`group ${optional ? "rounded-[20px] bg-mint px-5 py-4 sm:px-6" : ""}`}
      >
        <summary className="relative cursor-pointer list-none [&::-webkit-details-marker]:hidden">
          {/* The dot on the line is the fold button. */}
          <span
            aria-hidden
            className={`absolute top-[3px] grid size-[26px] place-items-center rounded-full shadow-[0_0_0_5px_#fff] transition-colors duration-200 ${
              optional
                ? "-left-[63px] bg-mint text-ink sm:-left-[67px] desk:-left-[79px]"
                : "-left-[43px] bg-ink text-white desk:-left-[55px] [summary:hover_&]:bg-brand"
            }`}
          >
            <ChevronRight
              strokeWidth={3}
              className="size-4 transition-transform duration-200 ease-out-soft group-open:rotate-90 motion-reduce:transition-none"
            />
          </span>
          <h2 className="heading text-[28px] leading-[1.1]">{title}</h2>
        </summary>
        {/* Inside the fold on purpose: a link to a target in here makes the browser open the step.
            The margin keeps the title above it in view. */}
        <span id={id} className="block scroll-mt-20" />
        {children}
      </details>
    </section>
  );
}
