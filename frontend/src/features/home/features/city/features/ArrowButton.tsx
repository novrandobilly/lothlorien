import styles from "./city.module.css";

interface ArrowButtonProps {
  side: "left" | "right";
  label: string;
  disabled: boolean;
  onClick: () => void;
}

export function ArrowButton({ side, label, disabled, onClick }: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      // Not the disabled attribute: that would drop keyboard focus at either end of the street.
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className={styles.arrow}
      style={{ [side]: "clamp(12px, 2vw, 28px)" }}
    >
      {side === "left" ? "‹" : "›"}
    </button>
  );
}
