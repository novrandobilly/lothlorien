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
};
