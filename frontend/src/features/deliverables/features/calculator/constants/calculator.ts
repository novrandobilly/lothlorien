import type { LostEstimateInput } from "@/components/retention/lost-value";
import type { Localized } from "@/lib/i18n";

export type FieldId = keyof LostEstimateInput;

export interface FieldCopy {
  label: string;
  hint: string;
  /** Shown after the number, such as "months". */
  unit?: string;
}

export interface ShareOption {
  value: number;
  label: string;
}

export interface CalculatorCopy {
  title: string;
  intro: string;
  fields: Record<FieldId, FieldCopy>;
  shareLabel: string;
  shareHint: string;
  shares: ShareOption[];
  lostTitle: string;
  lostExplain: (customers: string, months: string) => string;
  returnTitle: string;
  returnExplain: (customers: string) => string;
  estimateNote: string;
  ctaTitle: string;
  /** The first WhatsApp message, carrying the owner's own figures. */
  auditMessage: (customers: string, lost: string) => string;
}

/** Example figures the page opens with. The owner replaces them with their own. */
export const STARTING_INPUT: LostEstimateInput = {
  lostCustomers: 120,
  spendPerPurchase: 500_000,
  purchasesPerYear: 2,
  monthsGone: 8,
};

/** The owner picks how many come back. We never suggest a return rate. */
const SHARES = [0.05, 0.1, 0.2];

export const STARTING_SHARE = 0.1;

export const calculatorCopy: Localized<CalculatorCopy> = {
  en: {
    title: "Count what left, and what could come back.",
    intro: "Four numbers you already know. Rough is fine. Nothing you type is saved.",
    fields: {
      lostCustomers: {
        label: "Customers who stopped buying",
        hint: "People who used to buy, then haven't for a while.",
      },
      spendPerPurchase: {
        label: "Average spend per purchase",
        hint: "In rupiah, for one purchase.",
      },
      purchasesPerYear: {
        label: "Purchases per year, back when they were regular",
        hint: "Weekly is 52, monthly is 12.",
        unit: "times",
      },
      monthsGone: {
        label: "Months since they stopped, on average",
        hint: "A rough guess is enough.",
        unit: "months",
      },
    },
    shareLabel: "If this many come back",
    shareHint: "You choose. We don't promise how many return.",
    shares: [
      { value: SHARES[0], label: "1 in 20" },
      { value: SHARES[1], label: "1 in 10" },
      { value: SHARES[2], label: "2 in 10" },
    ],
    lostTitle: "Gone so far",
    lostExplain: (customers, months) => `What ${customers} customers would have spent in ${months} months.`,
    returnTitle: "In a year, if some come back",
    returnExplain: (customers) => `${customers} customers back, buying the way they used to.`,
    estimateNote: "An estimate from your own numbers, not a promise.",
    ctaTitle: "Want the real figure? Send your sales records and we check them for free.",
    auditMessage: (customers, lost) =>
      `Hi Envien Studio, I tried the calculator: about ${customers} customers stopped buying, roughly ${lost} so far. I would like the free audit for the real figure.`,
  },
  id: {
    title: "Hitung yang hilang, dan yang bisa balik.",
    intro: "Empat angka yang sudah Anda tahu. Kira-kira saja cukup. Tidak ada yang disimpan.",
    fields: {
      lostCustomers: {
        label: "Customer yang berhenti beli",
        hint: "Yang dulu beli, lalu lama tidak muncul.",
      },
      spendPerPurchase: {
        label: "Rata-rata belanja sekali beli",
        hint: "Dalam rupiah, untuk satu kali beli.",
      },
      purchasesPerYear: {
        label: "Dulu beli berapa kali setahun",
        hint: "Mingguan berarti 52, bulanan berarti 12.",
        unit: "kali",
      },
      monthsGone: {
        label: "Rata-rata sudah berhenti berapa bulan",
        hint: "Perkiraan kasar sudah cukup.",
        unit: "bulan",
      },
    },
    shareLabel: "Kalau yang balik sebanyak",
    shareHint: "Anda yang pilih. Kami tidak menjanjikan berapa yang balik.",
    shares: [
      { value: SHARES[0], label: "1 dari 20" },
      { value: SHARES[1], label: "1 dari 10" },
      { value: SHARES[2], label: "2 dari 10" },
    ],
    lostTitle: "Yang hilang selama ini",
    lostExplain: (customers, months) => `Belanja ${customers} customer selama ${months} bulan yang tidak masuk.`,
    returnTitle: "Setahun, kalau sebagian balik",
    returnExplain: (customers) => `${customers} customer balik dan belanja seperti dulu.`,
    estimateNote: "Perkiraan dari angka Anda sendiri, bukan janji hasil.",
    ctaTitle: "Mau angka pastinya? Kirim catatan penjualan Anda, kami cek gratis.",
    auditMessage: (customers, lost) =>
      `Halo Envien Studio, saya sudah coba kalkulatornya: sekitar ${customers} customer berhenti beli, kira-kira ${lost} yang hilang. Saya mau audit gratis untuk angka pastinya.`,
  },
};
