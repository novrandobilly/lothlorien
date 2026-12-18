import { formatRupiah } from "@/components/retention/lost-value";
import type { Customer } from "@/components/retention/types";
import type { Locale } from "@/lib/i18n";
import { demoCopy, MONTHS } from "../constants";

interface MonthlyHistoryProps {
  customer: Customer;
  locale: Locale;
}

/** Spend per month. Months without the customer stay as empty outlines, like the chairs. */
export function MonthlyHistory({ customer, locale }: MonthlyHistoryProps) {
  const highest = Math.max(...customer.monthly);

  return (
    <ol className="grid grid-cols-8 items-end gap-1.5 sm:gap-3">
      {customer.monthly.map((amount, index) => (
        <li key={MONTHS.en[index]} className="text-center">
          <span className="flex h-36 items-end sm:h-52" aria-hidden="true">
            {amount > 0 ? (
              <span className="w-full bg-(--text)" style={{ height: `${(amount / highest) * 100}%` }} />
            ) : (
              <span className="h-full w-full border border-dashed border-(--seat-empty)" />
            )}
          </span>
          <span className="mt-2 block text-[15px] text-(--soft)">{MONTHS[locale][index]}</span>
          <span className="sr-only">
            {amount > 0 ? formatRupiah(amount, locale) : demoCopy[locale].history.noPurchase}
          </span>
        </li>
      ))}
    </ol>
  );
}
