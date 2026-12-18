"use client";

import React from "react";
import { Check } from "lucide-react";
import { monthsGone } from "@/components/retention/lost-value";
import { lostCustomersCopy } from "@/components/retention/constants";
import type { Customer } from "@/components/retention/types";
import { ActionButton } from "@/components/ui/ActionButton";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { demoCopy } from "../constants";

interface TodaysGreetingsProps {
  customers: Customer[];
  approvedIds: string[];
  locale: Locale;
  onToggle: (customerId: string) => void;
  heading: React.ReactNode;
}

/** Scene 3: three names with a personal draft. Nothing goes out without the owner. */
export function TodaysGreetings({ customers, approvedIds, locale, onToggle, heading }: TodaysGreetingsProps) {
  const copy = demoCopy[locale].greetings;

  return (
    <div>
      {heading}
      <p className="mt-4 text-(--soft)">{copy.body}</p>

      <ul className="mt-8 border-b border-(--line) lg:mt-12">
        {customers.map((customer) => {
          const isApproved = approvedIds.includes(customer.id);
          return (
            <li
              key={customer.id}
              className="grid gap-4 border-t border-(--line) py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_13rem] md:items-center md:gap-8"
            >
              <div>
                <h2 className="text-xl leading-tight font-semibold">{customer.name}</h2>
                <p className="mt-1 text-(--soft)">
                  {customer.habit[locale]}, {lostCustomersCopy[locale].gone(monthsGone(customer))}
                </p>
              </div>
              <p className="max-w-[56ch] rounded-2xl rounded-tr-none bg-(--panel) p-4 text-lg leading-snug">
                {customer.draft[locale]}
              </p>
              {/* One button for both states, so keyboard focus stays put. */}
              <div className="flex min-h-13 items-center justify-between gap-3 md:justify-end">
                <span role="status" className={cn("items-center gap-2 text-lg font-semibold", isApproved ? "flex" : "sr-only")}>
                  {isApproved && (
                    <>
                      <Check aria-hidden="true" className="size-5" strokeWidth={2.5} />
                      {copy.approved}
                    </>
                  )}
                </span>
                <ActionButton
                  variant={isApproved ? "quiet" : "solid"}
                  onClick={() => onToggle(customer.id)}
                  aria-label={`${isApproved ? copy.undo : copy.approve}: ${customer.name}`}
                  className={isApproved ? undefined : "w-full"}
                >
                  {isApproved ? copy.undo : copy.approve}
                </ActionButton>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-(--soft)">{copy.notSent}</p>
    </div>
  );
}
