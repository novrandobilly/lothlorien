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
      { title: "Find", body: "We go through your records and find who stopped buying, and since when." },
      { title: "Write", body: "We prepare a short message for each person, based on what they used to buy." },
      { title: "Approve", body: "You read the messages and decide which ones go out.", isYours: true },
      { title: "Count", body: "We note who came back and how many rupiah they spent." },
    ],
  },
  id: {
    title: "Sehari-hari, Anda cukup menyetujui.",
    ours: "Kami yang kerjakan",
    yours: "Bagian Anda",
    steps: [
      { title: "Temukan", body: "Kami periksa catatan Anda dan mencari siapa yang berhenti beli, dan sejak kapan." },
      { title: "Tulis", body: "Kami siapkan pesan singkat untuk tiap orang, sesuai yang dulu mereka beli." },
      { title: "Setujui", body: "Anda baca pesannya dan putuskan mana yang dikirim.", isYours: true },
      { title: "Catat", body: "Kami catat siapa yang balik dan berapa rupiah belanjanya." },
    ],
  },
};
