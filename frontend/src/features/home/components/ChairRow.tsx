"use client";

import { useEffect, useRef, useState } from "react";
import { Seat } from "@/components/retention/Seat";

interface ChairRowProps {
  /** Whether customers are back in this row. One chair stays empty: not everyone returns. */
  areBack?: boolean;
}

const CHAIRS = 12;
const MISSING = [2, 6, 9];

/** One row of regulars. It appears twice on the page: with empty chairs, then with most of them back. */
export function ChairRow({ areBack = false }: ChairRowProps) {
  const row = useRef<HTMLDivElement>(null);
  // Rendered in its final state. Only a visitor who scrolls to it sees the chairs fill.
  const [isFilled, setIsFilled] = useState(areBack);

  useEffect(() => {
    const element = row.current;
    if (!areBack || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFilled(entry.isIntersecting);
        if (entry.isIntersecting) observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [areBack]);

  return (
    <div ref={row} aria-hidden="true" className="grid grid-cols-12 gap-x-[2.5%]">
      {Array.from({ length: CHAIRS }, (_, chair) => {
        const order = MISSING.indexOf(chair);
        const returns = isFilled && order < MISSING.length - 1;
        if (order < 0) return <Seat key={chair} state="filled" />;
        return (
          <Seat
            key={chair}
            state={returns ? "returned" : "empty"}
            style={{ transitionDelay: `${order * 220}ms` }}
          />
        );
      })}
    </div>
  );
}
