"use client";

import React, { useEffect, useState } from "react";
import { averagePerMonth, formatRupiah } from "@/components/retention/lost-value";
import { SAMPLE_LABEL } from "@/components/retention/constants";
import { Seat } from "@/components/retention/Seat";
import { SeatPlan } from "@/components/retention/SeatPlan";
import type { Customer, SampleBusiness } from "@/components/retention/types";
import { ActionButton } from "@/components/ui/ActionButton";
import { AUDIT_LABEL, AUDIT_URL } from "@/constants/contact";
import type { Locale } from "@/lib/i18n";
import { demoCopy } from "../constants";
import { RisingRupiah } from "./RisingRupiah";

interface ReturnedCustomersProps {
  business: SampleBusiness;
  /** Everyone the owner approved a message for. */
  greeted: Customer[];
  locale: Locale;
  onRestart: () => void;
  renderHeading: (text: string) => React.ReactNode;
}

/** Not everyone answers: with two or more greetings, the last one stays quiet. */
function splitByReply(greeted: Customer[]) {
  const returnedCount = greeted.length > 1 ? greeted.length - 1 : greeted.length;
  return { returned: greeted.slice(0, returnedCount), quiet: greeted.slice(returnedCount) };
}

/** Scene 4: chairs fill with orange and the rupiah that came back adds up. */
export function ReturnedCustomers({ business, greeted, locale, onRestart, renderHeading }: ReturnedCustomersProps) {
  const copy = demoCopy[locale].returned;
  const { returned, quiet } = splitByReply(greeted);
  const total = returned.reduce((sum, customer) => sum + averagePerMonth(customer), 0);
  const emptyCount = business.lost.length - returned.length;

  // The room is shown as the owner left it first, then the chairs fill.
  const [hasArrived, setHasArrived] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setHasArrived(true), 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-x-24">
      <div>
        {renderHeading(returned.length === 1 ? copy.oneTitle(returned[0].name) : copy.title)}
        <p className="mt-5 text-[clamp(2.75rem,11.5vw,6rem)] leading-[0.9] rupiah tracking-[-0.03em]">
          <RisingRupiah amount={total} locale={locale} />
        </p>
        <p className="mt-3 text-(--soft)">
          {SAMPLE_LABEL[locale]}. {copy.definition}
        </p>
        <SeatPlan
          business={business}
          label={copy.planLabel(returned.length, emptyCount)}
          returnedIds={hasArrived ? returned.map((customer) => customer.id) : []}
          className="mt-8 max-w-sm sm:max-w-md lg:mt-10"
        />
        <p className="mt-6 max-w-[44ch] text-(--soft)">{copy.stillEmpty(emptyCount)}</p>
      </div>

      <div className="lg:pt-1">
        <ul className="grid gap-2">
          {returned.map((customer, index) => (
            <li
              key={customer.id}
              className="grid min-h-20 grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-3 rounded-sm bg-(--panel) px-4 py-3"
            >
              <Seat
                state={hasArrived ? "returned" : "empty"}
                style={{ transitionDelay: `${index * 220}ms` }}
              />
              <span>
                <span className="block text-lg leading-tight font-semibold">{customer.name}</span>
                <span className="mt-1 block leading-snug">{customer.returned[locale]}</span>
              </span>
              <span className="text-lg rupiah">
                {formatRupiah(averagePerMonth(customer), locale)}
              </span>
            </li>
          ))}
          {quiet.map((customer) => (
            <li
              key={customer.id}
              className="grid min-h-20 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 rounded-sm bg-(--panel) px-4 py-3"
            >
              <Seat state="empty" />
              <span>
                <span className="block text-lg leading-tight font-semibold">{customer.name}</span>
                <span className="mt-1 block leading-snug text-(--soft)">{copy.noReply}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-(--soft)">{copy.honest}</p>

        <div className="mt-10">
          <ActionButton variant="signal" href={AUDIT_URL[locale]} className="w-full sm:w-auto">
            {AUDIT_LABEL[locale]}
          </ActionButton>
          <p className="mt-4 max-w-[48ch] text-(--soft)">{copy.auditNote}</p>
          <ActionButton variant="quiet" onClick={onRestart} className="mt-2 -ml-2">
            {copy.restart}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
