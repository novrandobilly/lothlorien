import { cn } from "@/lib/utils";
import { Seat } from "./Seat";
import type { SampleBusiness } from "./types";

interface SeatPlanProps {
  business: SampleBusiness;
  label: string;
  /** Customers whose chair is taken again. */
  returnedIds?: string[];
  /** The customer being pointed at in the list next to the plan. */
  highlightedId?: string | null;
  className?: string;
}

const RETURN_STAGGER_MS = 220;

export function SeatPlan({
  business,
  label,
  returnedIds = [],
  highlightedId = null,
  className = "",
}: SeatPlanProps) {
  return (
    <div role="img" aria-label={label} className={cn("grid grid-cols-8 gap-x-[3.5%] gap-y-3 sm:gap-y-5", className)}>
      {Array.from({ length: business.seats }, (_, seat) => {
        const customer = business.lost[business.lostSeats.indexOf(seat)];
        if (!customer) return <Seat key={seat} state="filled" />;

        const returnOrder = returnedIds.indexOf(customer.id);
        return (
          <Seat
            key={seat}
            state={returnOrder >= 0 ? "returned" : "empty"}
            className={cn(highlightedId === customer.id && "stroke-(--text)")}
            style={returnOrder >= 0 ? { transitionDelay: `${returnOrder * RETURN_STAGGER_MS}ms` } : undefined}
          />
        );
      })}
    </div>
  );
}
