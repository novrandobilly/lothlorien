import type { Localized } from "@/lib/i18n";

export const SAMPLE_LABEL: Localized = { en: "Sample data", id: "Data contoh" };

export interface LostCustomersCopy {
  title: string;
  definition: string;
  planLabel: (regulars: number, lost: number) => string;
  legendRegular: string;
  legendLost: string;
  gone: (months: number) => string;
  pick: string;
}

export const lostCustomersCopy: Localized<LostCustomersCopy> = {
  en: {
    title: "These customers stopped buying",
    definition: "What they usually spent per month, times the months since they stopped.",
    planLabel: (regulars, lost) => `${regulars} chairs filled by regulars, ${lost} chairs empty.`,
    legendRegular: "Still a regular",
    legendLost: "Gone quiet",
    gone: (months) => `gone ${months}\u00a0months`,
    pick: "Pick a name to see what happened.",
  },
  id: {
    title: "Mereka berhenti beli",
    definition: "Belanja rata-rata per bulan dikali lama mereka berhenti.",
    planLabel: (regulars, lost) => `${regulars} kursi terisi customer rutin, ${lost} kursi kosong.`,
    legendRegular: "Masih rutin",
    legendLost: "Sudah berhenti",
    gone: (months) => `berhenti ${months}\u00a0bulan`,
    pick: "Pilih satu nama untuk melihat ceritanya.",
  },
};
