"use client";

import React from "react";
import { averagePerMonth, formatRupiah, lostValue, monthsGone } from "@/components/retention/lost-value";
import type { Customer } from "@/components/retention/types";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { demoCopy } from "../constants";
import { MonthlyHistory } from "./MonthlyHistory";
import { ScrapNote } from "./ScrapNote";

interface CustomerHistoryProps {
  customer: Customer;
  locale: Locale;
  isTidy: boolean;
  renderHeading: (text: string) => React.ReactNode;
}

/** Scene 2: scattered notes line up into one customer history. */
export function CustomerHistory({ customer, locale, isTidy, renderHeading }: CustomerHistoryProps) {
  const copy = demoCopy[locale].history;

  return (
    <div>
      {renderHeading(isTidy ? copy.tidyTitle(customer.name) : copy.messyTitle(customer.name))}
      <p className={cn("mt-4 max-w-[52ch] text-(--soft)", isTidy && "sr-only")}>{copy.messyBody}</p>

      <ul
        className={cn(
          "grid",
          isTidy ? "mt-6 sm:mt-10" : "mt-10",
          isTidy ? "gap-1.5 sm:grid-cols-3 sm:gap-3" : "gap-5 sm:grid-cols-3 sm:gap-8 sm:py-8",
        )}
      >
        {customer.scraps.map((scrap, index) => (
          <ScrapNote
            key={scrap.source}
            source={scrap.source}
            sourceLabel={copy.source[scrap.source]}
            text={scrap.text[locale]}
            index={index}
            isTidy={isTidy}
          />
        ))}
      </ul>

      {isTidy && (
        <div className="enter-rise mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <MonthlyHistory customer={customer} locale={locale} />
          <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-1">
            <div>
              <dt className="text-(--soft)">{copy.rhythm}</dt>
              <dd className="text-xl font-semibold">
                {formatRupiah(averagePerMonth(customer), locale)} {copy.perMonth}
              </dd>
            </div>
            <div>
              <dt className="text-(--soft)">{copy.gap}</dt>
              <dd className="text-xl font-semibold">{copy.months(monthsGone(customer))}</dd>
            </div>
            <div>
              <dt className="text-(--soft)">{copy.lost}</dt>
              <dd className="text-4xl leading-none rupiah tracking-tight lg:text-5xl">
                {formatRupiah(lostValue(customer), locale)}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
