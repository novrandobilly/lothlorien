import type { LostEstimateInput } from "@/components/retention/lost-value";
import type { Localized } from "@/lib/i18n";
import type { Choice } from "../../../components/ChoiceGroup";

export interface FieldCopy {
  label: string;
  hint: string;
}

export interface RoughEstimateCopy {
  title: string;
  intro: string;
  lostCustomers: FieldCopy;
  spendPerPurchase: FieldCopy;
  purchasesPerYear: FieldCopy & { options: Choice[] };
  monthsGone: FieldCopy & { options: Choice[] };
  lostTitle: string;
  lostExplain: (customers: string, months: string) => string;
  returnTitle: string;
  returnExplain: (customers: string) => string;
  estimateNote: string;
  ctaTitle: string;
  /** The first WhatsApp message, carrying the owner's own figures. */
  auditMessage: (customers: string, lost: string) => string;
}

/** Example figures the section opens with. The owner replaces them with their own. */
export const STARTING_INPUT: LostEstimateInput = {
  lostCustomers: 50,
  spendPerPurchase: 500_000,
  purchasesPerYear: 12,
  monthsGone: 6,
};

export const roughEstimateCopy: Localized<RoughEstimateCopy> = {
  en: {
    title: "No file yet? A rough guess works too.",
    intro: "Answer from memory. Nothing you type is saved.",
    lostCustomers: {
      label: "About how many regulars you rarely see now",
      hint: "People who used to come back, then went quiet.",
    },
    spendPerPurchase: {
      label: "What they usually spent each time",
      hint: "In rupiah. A round number is fine.",
    },
    purchasesPerYear: {
      label: "How often they used to buy",
      hint: "Pick the closest.",
      options: [
        { value: 52, label: "Every week" },
        { value: 12, label: "Every month" },
        { value: 4, label: "Every 3 months" },
        { value: 1, label: "Once a year" },
      ],
    },
    monthsGone: {
      label: "How long they have been away",
      hint: "Roughly, on average.",
      options: [
        { value: 3, label: "About 3 months" },
        { value: 6, label: "About 6 months" },
        { value: 12, label: "A year or more" },
      ],
    },
    lostTitle: "Gone so far",
    lostExplain: (customers, months) => `What ${customers} customers would have spent in ${months} months.`,
    returnTitle: "In a year, if some come back",
    returnExplain: (customers) => `${customers} customers back, buying the way they used to.`,
    estimateNote: "An estimate from your own numbers, not a promise.",
    ctaTitle: "Want the real figure? Run the check on your file above, or send it to us and we check it for free.",
    auditMessage: (customers, lost) =>
      `Hi Envien Studio, I tried the calculator: about ${customers} regulars went quiet, roughly ${lost} so far. I would like the free audit for the real figure.`,
  },
  id: {
    title: "Belum ada file? Kira-kira juga bisa.",
    intro: "Jawab dari ingatan saja. Tidak ada yang disimpan.",
    lostCustomers: {
      label: "Kira-kira berapa customer rutin yang sekarang jarang kelihatan",
      hint: "Yang dulu sering balik, lalu diam.",
    },
    spendPerPurchase: {
      label: "Biasanya mereka belanja berapa sekali beli",
      hint: "Dalam rupiah. Angka bulat juga boleh.",
    },
    purchasesPerYear: {
      label: "Dulu mereka beli seberapa sering",
      hint: "Pilih yang paling dekat.",
      options: [
        { value: 52, label: "Tiap minggu" },
        { value: 12, label: "Tiap bulan" },
        { value: 4, label: "Tiap 3 bulan" },
        { value: 1, label: "Setahun sekali" },
      ],
    },
    monthsGone: {
      label: "Sudah berapa lama mereka tidak muncul",
      hint: "Kira-kira, rata-rata.",
      options: [
        { value: 3, label: "Sekitar 3 bulan" },
        { value: 6, label: "Sekitar 6 bulan" },
        { value: 12, label: "Setahun lebih" },
      ],
    },
    lostTitle: "Yang hilang selama ini",
    lostExplain: (customers, months) => `Belanja ${customers} customer selama ${months} bulan yang tidak masuk.`,
    returnTitle: "Setahun, kalau sebagian balik",
    returnExplain: (customers) => `${customers} customer balik dan belanja seperti dulu.`,
    estimateNote: "Perkiraan dari angka Anda sendiri, bukan janji hasil.",
    ctaTitle: "Mau angka pastinya? Coba cek file Anda di atas, atau kirim ke kami dan kami cek gratis.",
    auditMessage: (customers, lost) =>
      `Halo Envien Studio, saya sudah coba kalkulatornya: sekitar ${customers} customer rutin jarang kelihatan, kira-kira ${lost} yang hilang. Saya mau audit gratis untuk angka pastinya.`,
  },
};
