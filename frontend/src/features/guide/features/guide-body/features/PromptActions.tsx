import type { guideCopy } from "../../../constants";
import { CopyPromptButton } from "./CopyPromptButton";

interface PromptActionsProps {
  prompt: string;
  copy: (typeof guideCopy)["id"];
}

/** Below every prompt: the copy button, and a note that the prompt is only an example. */
export function PromptActions({ prompt, copy }: PromptActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <CopyPromptButton prompt={prompt} label={copy.copyPrompt} doneLabel={copy.copied} />
      <p className="text-[13px] leading-snug text-ink/80">{copy.promptNote}</p>
    </div>
  );
}
