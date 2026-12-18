import type { Localized } from "@/lib/i18n";

export type BusinessId = "tennis" | "supplier";

/** One scrap of scattered data about a customer. */
export interface DataScrap {
  source: "whatsapp" | "receipt" | "excel";
  text: Localized;
}

export interface Customer {
  id: string;
  name: string;
  habit: Localized;
  /** Spend per month in rupiah, oldest first. Trailing zeros are the months without them. */
  monthly: number[];
  scraps: DataScrap[];
  draft: Localized;
  /** Shown once the customer is back. */
  returned: Localized;
}

export interface SampleBusiness {
  id: BusinessId;
  label: Localized;
  /** How many seats the plan shows, lost customers included. */
  seats: number;
  /** Which seats stand empty, in the same order as `lost`. */
  lostSeats: number[];
  lost: Customer[];
}
