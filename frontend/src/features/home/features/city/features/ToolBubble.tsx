import type { CSSProperties, FocusEvent } from "react";
import type { Tool } from "../constants";
import styles from "./city.module.css";

interface ToolBubbleProps {
  tool: Tool;
  selected: boolean;
  onSelect: () => void;
  onFocus: (event: FocusEvent) => void;
  onBlur: () => void;
}

export function ToolBubble({
  tool: { label, pin },
  selected,
  onSelect,
  onFocus,
  onBlur,
}: ToolBubbleProps) {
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
    </button>
  );
}
