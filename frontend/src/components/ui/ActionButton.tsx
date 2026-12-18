import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** signal: the audit CTA only. solid: the next step. quiet: everything else. */
export type ActionVariant = "signal" | "solid" | "quiet";

const variantStyles: Record<ActionVariant, string> = {
  signal: "bg-signal text-ink hover:bg-signal-hover",
  solid: "bg-(--solid) text-(--on-solid) hover:opacity-90",
  quiet: "text-(--text) underline decoration-1 underline-offset-[6px] hover:decoration-2",
};

const baseStyles =
  "inline-flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-sm text-center text-lg leading-tight font-semibold select-none transition-[transform,background-color,opacity] duration-150 ease-out-strong active:scale-[0.97]";

type ActionButtonProps = {
  variant?: ActionVariant;
  className?: string;
  children: React.ReactNode;
} & (
  | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">)
  | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
);

export function ActionButton({ variant = "solid", className, children, ...props }: ActionButtonProps) {
  const classes = cn(baseStyles, variant === "quiet" ? "px-2" : "px-6", variantStyles[variant], className);

  if (props.href !== undefined) {
    const isExternal = /^https?:/.test(props.href);
    return isExternal ? (
      <a target="_blank" rel="noopener noreferrer" {...props} className={classes}>
        {children}
      </a>
    ) : (
      <Link {...props} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...props} className={classes}>
      {children}
    </button>
  );
}
