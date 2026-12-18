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

/** How many of the lost customers come back, if `share` of them do. The owner picks the share. */
export function returningCustomers(lostCustomers: number, share: number): number {
  return Math.round(lostCustomers * share);
}

/** A year of spending from the customers who come back, buying as they used to. */
export function estimateYearlyReturn(input: LostEstimateInput, share: number): number {
  return returningCustomers(input.lostCustomers, share) * input.spendPerPurchase * input.purchasesPerYear;
}
