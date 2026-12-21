"use client";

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

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 min-w-[150px] rounded-full bg-ink px-[22px] py-3 text-[17px] font-extrabold text-white transition-transform duration-[160ms] ease-out-soft active:scale-[.97] motion-reduce:transition-none"
    >
      <span aria-live="polite">{done ? doneLabel : label}</span>
    </button>
  );
}
