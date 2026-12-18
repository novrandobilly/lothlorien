import { cn } from "@/lib/utils";

export type SeatState = "filled" | "empty" | "returned";

const stateStyles: Record<SeatState, string> = {
  filled: "fill-(--seat) stroke-(--seat)",
  empty: "fill-transparent stroke-(--seat-empty)",
  returned: "fill-signal stroke-signal",
};

interface SeatProps {
  state: SeatState;
  className?: string;
  style?: React.CSSProperties;
}

/** One customer, one chair. Purely visual: the surrounding text carries the meaning. */
export function Seat({ state, className, style }: SeatProps) {
  return (
    <svg
      viewBox="0 0 20 28"
      aria-hidden="true"
      style={style}
      className={cn("block w-full transition-[fill,stroke] duration-500", stateStyles[state], className)}
    >
      <path
        strokeWidth="1.1"
        strokeLinejoin="round"
        d="M3 1.5h3.2l1.3 13H17v3h-.8L17.500 27h-2.300L14 17.500H7L6 27H3.700l1-10.500z"
      />
    </svg>
  );
}
