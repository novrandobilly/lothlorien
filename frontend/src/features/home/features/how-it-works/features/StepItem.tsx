import { cn } from "@/lib/utils";
import type { WorkStep } from "../constants";

interface StepItemProps {
  step: WorkStep;
  owner: string;
}

export function StepItem({ step, owner }: StepItemProps) {
  return (
    <li
      className={cn(
        "flex flex-col gap-x-8 gap-y-2 p-5 sm:p-7 lg:min-h-96 lg:justify-between",
        step.isYours ? "bg-ink text-white" : "bg-(--panel)",
      )}
    >
      <p className={step.isYours ? "text-[#d8d3ce]" : "text-(--soft)"}>{owner}</p>
      <div>
        <h3 className="display text-[clamp(1.75rem,2.6vw,2.25rem)]">{step.title}</h3>
        <p className="mt-3 max-w-[36ch] text-lg leading-snug lg:min-h-[6.5em]">{step.body}</p>
      </div>
    </li>
  );
}
