"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const DONE_MS = 2000;

interface CopyPromptButtonProps {
  prompt: string;
  label: string;
  doneLabel: string;
}

export function CopyPromptButton({ prompt, label, doneLabel }: CopyPromptButtonProps) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      // The browser refused. Keep the label, so it never claims a copy that did not happen.
      return;
    }
    setDone(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), DONE_MS);
  };

  const Icon = done ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      // The button is small, so the invisible "before" keeps it easy to tap.
      className="relative inline-flex h-8 items-center gap-1.5 rounded-lg border border-ink/20 bg-white px-2.5 text-[13px] font-bold transition-colors duration-150 before:absolute before:-inset-1.5 hover:border-ink/50 motion-reduce:transition-none"
    >
      <Icon aria-hidden className="size-3.5" strokeWidth={2.25} />
      <span aria-live="polite">{done ? doneLabel : label}</span>
    </button>
  );
}
