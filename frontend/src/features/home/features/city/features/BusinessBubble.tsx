import type { CSSProperties, FocusEvent } from "react";
import type { Business } from "../constants";
import styles from "./city.module.css";

interface BusinessBubbleProps {
  business: Business;
  selected: boolean;
  onSelect: () => void;
  onFocus: (event: FocusEvent) => void;
  onBlur: () => void;
}

export function BusinessBubble({
  business: { label, pin },
  selected,
  onSelect,
  onFocus,
  onBlur,
}: BusinessBubbleProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      onFocus={onFocus}
      onBlur={onBlur}
      className={styles.bubble}
      style={{ "--x": pin[0], "--y": pin[1] } as CSSProperties}
    >
      {label}
      <span aria-hidden="true" className={styles.bubbleArrow}>
        ›
      </span>
    </button>
  );
}
