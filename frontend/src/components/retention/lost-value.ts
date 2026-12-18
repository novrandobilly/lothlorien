import type { Locale } from "@/lib/i18n";
import type { Customer } from "./types";

/** Months since the customer last bought: the zeros at the end of their history. */
export function monthsGone(customer: Customer): number {
  const lastActive = customer.monthly.findLastIndex((amount) => amount > 0);
  return customer.monthly.length - 1 - lastActive;
}

/** Average spend over the months in which they still bought. */
export function averagePerMonth(customer: Customer): number {
  const active = customer.monthly.filter((amount) => amount > 0);
  return active.reduce((sum, amount) => sum + amount, 0) / active.length;
}

/** The only definition of lost value on the site: average per month times months gone. */
export function lostValue(customer: Customer): number {
  return Math.round(averagePerMonth(customer) * monthsGone(customer));
}

export function totalLostValue(customers: Customer[]): number {
  return customers.reduce((sum, customer) => sum + lostValue(customer), 0);
}

const numberFormat = {
  en: new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }),
  id: new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }),
};

export function formatRupiah(amount: number, locale: Locale): string {
  return `Rp ${numberFormat[locale].format(amount)}`;
}

/** What an owner types into the calculator. All figures are their own rough numbers. */
export interface LostEstimateInput {
  lostCustomers: number;
  spendPerPurchase: number;
  purchasesPerYear: number;
  monthsGone: number;
}

/** Same definition as `lostValue`, from rough totals: spend per month times the months gone. */
export function estimateLostValue({ lostCustomers, spendPerPurchase, purchasesPerYear, monthsGone }: LostEstimateInput): number {
  return Math.round(((lostCustomers * spendPerPurchase * purchasesPerYear) / 12) * monthsGone);
}

/** How many of the lost customers come back, if `share` of them do. The owner picks the share. At least one, when anyone left. */
export function returningCustomers(lostCustomers: number, share: number): number {
  return lostCustomers > 0 ? Math.max(1, Math.round(lostCustomers * share)) : 0;
}

/** A year of spending from the customers who come back, buying as they used to. */
export function estimateYearlyReturn(input: LostEstimateInput, share: number): number {
  return returningCustomers(input.lostCustomers, share) * input.spendPerPurchase * input.purchasesPerYear;
}

/** One row of an owner's own sales file, after it has been read. */
export interface Purchase {
  customer: string;
  date: Date;
  amount: number;
}

export type CustomerStatus = "active" | "late" | "lost";

export interface CustomerRhythm {
  name: string;
  purchases: number;
  averageSpend: number;
  /** Median days between purchases, or the file's usual rhythm when there are fewer than 3 purchases. */
  rhythmDays: number;
  daysSinceLast: number;
  status: CustomerStatus;
  /** Spend per month times the months since the last purchase, as in `lostValue`. Zero for active customers. */
  lostValue: number;
  /** A year of spending at their old rhythm. */
  yearlyValue: number;
}

export interface FileInsight {
  customers: CustomerRhythm[];
  counts: Record<CustomerStatus, number>;
  /** The newest date in the file. Everything is counted up to this day, so an old export still reads right. */
  asOf: Date;
  totalLost: number;
  /** Yearly spending of the late and lost customers, if all of them came back. */
  yearlyIfBack: number;
}

/** Ratio of days since the last purchase to the usual rhythm. Spec v1 starting values. */
const LATE_RATIO = 1.5;
const LOST_RATIO = 3;
const FALLBACK_RHYTHM_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function dayNumber(date: Date): number {
  return Math.floor(date.getTime() / DAY_MS);
}

/** Groups purchases by customer and reads each customer's buying rhythm, as spec v1 describes. */
export function analyzePurchases(purchases: Purchase[]): FileInsight {
  const byCustomer = new Map<string, { name: string; days: number[]; total: number; count: number }>();
  for (const purchase of purchases) {
    const key = purchase.customer.trim().toLowerCase().replace(/\s+/g, " ");
    const entry = byCustomer.get(key) ?? { name: purchase.customer.trim(), days: [], total: 0, count: 0 };
    entry.days.push(dayNumber(purchase.date));
    entry.total += purchase.amount;
    entry.count += 1;
    byCustomer.set(key, entry);
  }

  const asOfDay = purchases.reduce((latest, purchase) => Math.max(latest, dayNumber(purchase.date)), -Infinity);
  const entries = [...byCustomer.values()].map((entry) => {
    const days = [...new Set(entry.days)].sort((a, b) => a - b);
    const gaps = days.slice(1).map((day, index) => day - days[index]);
    return { ...entry, days, ownRhythm: days.length >= 3 ? median(gaps) : undefined };
  });

  const knownRhythms = entries.flatMap((entry) => (entry.ownRhythm === undefined ? [] : [entry.ownRhythm]));
  const usualRhythm = knownRhythms.length ? median(knownRhythms) : FALLBACK_RHYTHM_DAYS;

  const customers = entries.map((entry): CustomerRhythm => {
    const rhythmDays = Math.max(1, entry.ownRhythm ?? usualRhythm);
    const daysSinceLast = asOfDay - entry.days[entry.days.length - 1];
    const ratio = daysSinceLast / rhythmDays;
    const status: CustomerStatus = ratio > LOST_RATIO ? "lost" : ratio >= LATE_RATIO ? "late" : "active";
    const averageSpend = entry.total / entry.count;
    return {
      name: entry.name,
      purchases: entry.count,
      averageSpend,
      rhythmDays,
      daysSinceLast,
      status,
      lostValue: status === "active" ? 0 : Math.round((averageSpend * daysSinceLast) / rhythmDays),
      yearlyValue: Math.round((averageSpend * 365) / rhythmDays),
    };
  });

  const gone = customers.filter((customer) => customer.status !== "active");
  return {
    customers,
    counts: {
      active: customers.length - gone.length,
      late: gone.filter((customer) => customer.status === "late").length,
      lost: gone.filter((customer) => customer.status === "lost").length,
    },
    asOf: new Date(asOfDay * DAY_MS),
    totalLost: gone.reduce((sum, customer) => sum + customer.lostValue, 0),
    yearlyIfBack: gone.reduce((sum, customer) => sum + customer.yearlyValue, 0),
  };
}
