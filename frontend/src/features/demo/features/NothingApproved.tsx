import { SeatPlan } from "@/components/retention/SeatPlan";
import type { SampleBusiness } from "@/components/retention/types";
import { ActionButton } from "@/components/ui/ActionButton";
import type { Locale } from "@/lib/i18n";
import { demoCopy } from "../constants";

interface NothingApprovedProps {
  business: SampleBusiness;
  locale: Locale;
  onOpenGreetings: () => void;
  heading: React.ReactNode;
}

/** Scene 4 when the owner approved nothing: nobody was greeted, so nobody came back. */
export function NothingApproved({ business, locale, onOpenGreetings, heading }: NothingApprovedProps) {
  const copy = demoCopy[locale];

  return (
    <div>
      {heading}
      <p className="mt-4 max-w-[44ch] text-lg leading-normal">{copy.nothingApproved.body}</p>
      <SeatPlan
        business={business}
        label={copy.returned.planLabel(0, business.lost.length)}
        className="mt-8 max-w-sm sm:max-w-md lg:mt-10"
      />
      <ActionButton onClick={onOpenGreetings} className="mt-10 w-full sm:w-auto">
        {copy.nothingApproved.action}
      </ActionButton>
    </div>
  );
}
