import type { DataScrap } from "@/components/retention/types";
import { cn } from "@/lib/utils";

interface ScrapNoteProps {
  source: DataScrap["source"];
  sourceLabel: string;
  text: string;
  index: number;
  isTidy: boolean;
}

// How each scrap lies on the table before anyone tidies up.
const messyPlacement = [
  "-rotate-2 sm:-translate-y-3",
  "rotate-3 translate-x-2 sm:translate-y-6",
  "-rotate-1 sm:translate-x-3 sm:-translate-y-1",
];

const paper: Record<DataScrap["source"], string> = {
  whatsapp: "rounded-2xl rounded-tl-none bg-[#e4dcd5]",
  receipt: "bg-white",
  excel: "border border-[#b3aaa2] bg-[#f3f1ef]",
};

export function ScrapNote({ source, sourceLabel, text, index, isTidy }: ScrapNoteProps) {
  return (
    <li
      className={cn(
        "flex text-ink transition-transform duration-500 ease-out-strong",
        paper[source],
        isTidy
          ? "items-baseline gap-4 px-4 py-2.5 sm:flex-col sm:gap-1 sm:py-3"
          : cn("min-h-28 flex-col justify-between gap-3 p-4 sm:min-h-36", messyPlacement[index]),
      )}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <span className={cn("shrink-0 text-[#5c534c]", isTidy && "w-20 sm:w-auto")}>{sourceLabel}</span>
      <span className={cn("text-lg leading-snug", source !== "whatsapp" && "tabular-nums")}>{text}</span>
    </li>
  );
}
