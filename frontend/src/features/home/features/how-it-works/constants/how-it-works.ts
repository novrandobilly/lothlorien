import type { Localized } from "@/lib/i18n";

export interface WorkStep {
  title: string;
  body: string;
  isYours?: boolean;
}

export interface HowItWorksCopy {
  title: string;
  ours: string;
  yours: string;
  steps: WorkStep[];
}

export const howItWorksCopy: Localized<HowItWorksCopy> = {
  en: {
    title: "Day to day, you only approve.",
    ours: "We do this",
    yours: "You do this",
    steps: [
      {
        title: "Find who stopped buying",
        body: "We go through your sales records and spot who used to buy regularly, then went quiet.",
      },
      {
        title: "Write their messages",
        body: "A short, personal message for each person, based on what they used to buy.",
      },
      {
        title: "Read and approve",
        body: "A few minutes a day. Nothing goes out without your yes.",
        isYours: true,
      },
      {
        title: "Report who came back",
        body: "Every month you see who bought again after your message, and how many rupiah.",
      },
    ],
  },
  id: {
    title: "Sehari-hari, Anda cukup menyetujui.",
    ours: "Kami yang kerjakan",
    yours: "Bagian Anda",
    steps: [
      {
        title: "Cari yang berhenti beli",
        body: "Kami periksa catatan penjualan Anda dan menemukan siapa yang dulu rutin beli, lalu diam.",
      },
      {
        title: "Tulis pesannya",
        body: "Pesan singkat dan personal untuk tiap orang, sesuai yang dulu mereka beli.",
      },
      {
        title: "Baca dan setujui",
        body: "Cukup beberapa menit sehari. Tidak ada pesan yang terkirim tanpa persetujuan Anda.",
        isYours: true,
      },
      {
        title: "Lapor siapa yang balik",
        body: "Tiap bulan Anda lihat siapa yang beli lagi setelah disapa, dan berapa rupiahnya.",
      },
    ],
  },
};
