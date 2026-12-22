import type { Localized } from "@/lib/locale";

interface ServiceCopy {
  title: string;
  steps: { title: string; text: string }[];
}

export const serviceCopy: Localized<ServiceCopy> = {
  id: {
    title: "Tidak sempat pasang sendiri? Kami yang kerjakan.",
    steps: [
      {
        title: "Kami mampir dulu",
        text: "Melihat cara kerja bisnis kamu hari ini dan bagian yang paling menyita waktu.",
      },
      {
        title: "Pasang yang perlu",
        text: "Alat yang sudah kamu punya dipakai duluan. Bikin baru kalau memang harus.",
      },
      {
        title: "Tim kamu yang pegang",
        text: "Kami ajari sampai bisa, dengan batas jelas apa yang boleh jalan sendiri.",
      },
    ],
  },
  en: {
    title: "No time to set it up? We do it for you.",
    steps: [
      {
        title: "We drop by first",
        text: "We look at how your business runs today and which part eats the most time.",
      },
      {
        title: "Set up what you need",
        text: "The tools you already have come first. We only build something new if we must.",
      },
      {
        title: "Your team takes over",
        text: "We train them until it works, with clear limits on what may run on its own.",
      },
    ],
  },
};
