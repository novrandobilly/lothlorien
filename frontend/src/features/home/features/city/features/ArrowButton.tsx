interface ArrowButtonProps {
  label: string;
  /** Leave out at the end of the street: the button then fades and does nothing. */
  onClick?: () => void;
  children: React.ReactNode;
}

export function ArrowButton({ label, onClick, children }: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      // Not the disabled attribute: that would drop keyboard focus at the end of the street.
      aria-disabled={!onClick}
      onClick={onClick}
      className="size-11 rounded-full border-2 border-ink bg-white text-[22px] leading-none font-extrabold shadow-[0_3px_0_var(--color-ink)] transition-[transform,opacity] duration-[160ms] ease-out-soft aria-disabled:cursor-default! aria-disabled:opacity-35 not-aria-disabled:active:translate-y-[2px] not-aria-disabled:active:shadow-[0_1px_0_var(--color-ink)] motion-reduce:transition-none"
    >
      {children}
    </button>
  );
}
