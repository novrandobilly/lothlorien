"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { lostCustomersCopy, SAMPLE_LABEL } from "./constants";
import { formatRupiah, lostValue, monthsGone, totalLostValue } from "./lost-value";
import { Seat } from "./Seat";
import { SeatPlan } from "./SeatPlan";
import type { SampleBusiness } from "./types";

type LostCustomersProps = {
  business: SampleBusiness;
  locale: Locale;
  /** The scene's heading, so each page keeps its own heading level and focus handling. */
  heading: React.ReactNode;
  action?: React.ReactNode;
} & (
  | { onSelect: (customerId: string) => void; demoPath?: undefined }
  /** Outside the demo, a name links to that customer's story in it. */
  | { demoPath: string; onSelect?: undefined }
);

const rowStyles =
  "group grid min-h-16 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 py-3 text-left transition-colors duration-150 hover:bg-(--hover) active:bg-(--hover) sm:px-3";

/** Scene 1: one rupiah figure, the empty chairs, and the names behind them. */
export function LostCustomers({ business, locale, onSelect, demoPath, heading, action }: LostCustomersProps) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const copy = lostCustomersCopy[locale];
  const regulars = business.seats - business.lost.length;

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-x-24">
      <div>
        {heading}
        <p className="mt-5 text-[clamp(2.75rem,11.5vw,6rem)] leading-[0.9] rupiah tracking-[-0.03em]">
          {formatRupiah(totalLostValue(business.lost), locale)}
        </p>
        <p className="mt-3 max-w-[44ch] text-(--soft)">
          {SAMPLE_LABEL[locale]}. {copy.definition}
        </p>
        <SeatPlan
          business={business}
          label={copy.planLabel(regulars, business.lost.length)}
          highlightedId={highlightedId}
          className="mt-8 max-w-sm sm:max-w-md lg:mt-10"
        />
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-(--soft)">
          <li className="flex items-center gap-2">
            <Seat state="filled" className="w-3.5" /> {copy.legendRegular}
          </li>
          <li className="flex items-center gap-2">
            <Seat state="empty" className="w-3.5" /> {copy.legendLost}
          </li>
        </ul>
      </div>

      <div className="lg:pt-1">
        <p className="text-(--soft)">{copy.pick}</p>
        <ul className="mt-3 border-b border-(--line)">
          {business.lost.map((customer) => {
            const row = {
              onMouseEnter: () => setHighlightedId(customer.id),
              onMouseLeave: () => setHighlightedId(null),
              onFocus: () => setHighlightedId(customer.id),
              onBlur: () => setHighlightedId(null),
              className: rowStyles,
              children: (
                <>
                  <span>
                    <span className="block text-lg leading-tight font-semibold">{customer.name}</span>
                    <span className="mt-1 block leading-snug text-(--soft)">
                      {customer.habit[locale]},{" "}
                      <span className="inline-block">{copy.gone(monthsGone(customer))}</span>
                    </span>
                  </span>
                  <span className="text-lg rupiah">{formatRupiah(lostValue(customer), locale)}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="size-5 text-(--soft) transition-transform duration-150 ease-out-strong group-hover:translate-x-0.5"
                  />
                </>
              ),
            };
            return (
              <li key={customer.id} className="border-t border-(--line)">
                {demoPath === undefined ? (
                  <button type="button" onClick={() => onSelect(customer.id)} {...row} />
                ) : (
                  <Link href={`${demoPath}#${customer.id}`} {...row} />
                )}
              </li>
            );
          })}
        </ul>
        {action}
      </div>
    </div>
  );
}
