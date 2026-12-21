import type { ReactNode } from "react";

interface StepBlockProps {
  label: string;
  title: string;
  children: ReactNode;
}

/** One numbered step of the demo cycle. */
export function StepBlock({ label, title, children }: StepBlockProps) {
  return (
    <section className="border-t border-(--line) pt-8">
      <p className="text-(--soft)">{label}</p>
      <h2 className="mt-1 text-[1.375rem] leading-tight font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
