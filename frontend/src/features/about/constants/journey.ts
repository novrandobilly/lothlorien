import type { Localized } from "@/lib/locale";

interface JourneyStop {
  period: string;
  place: string;
  role: string;
  text: string;
}

/** Newest first. */
export const journey: Localized<JourneyStop[]> = {
  id: [
    {
      period: "Sekarang",
      place: "Envien Studio",
      role: "Founder",
      text: "Menulis guide AI, mengajar workshop online, dan membantu bisnis memasang AI di pekerjaan sehari-hari.",
    },
    {
      period: "September 2022 sampai sekarang",
      place: "Transfez, Jakarta",
      role: "Senior Frontend Engineer",
      text: "Menangani aplikasi mobile dan web.",
    },
    {
      period: "Juni sampai Juli 2022",
      place: "Swadeli, Jakarta",
      role: "Kontrak, UI/UX dan frontend",
      text: "Merancang ulang alur aplikasi mobile dan dashboard admin, lalu membangun frontend dashboard-nya.",
    },
  ],
  en: [
    {
      period: "Now",
      place: "Envien Studio",
      role: "Founder",
      text: "Writing AI guides, teaching online workshops, and helping businesses use AI in their daily work.",
    },
    {
      period: "September 2022 to now",
      place: "Transfez, Jakarta",
      role: "Senior Frontend Engineer",
      text: "Working on the mobile and web apps.",
    },
    {
      period: "June to July 2022",
      place: "Swadeli, Jakarta",
      role: "Contract, UI/UX and frontend",
      text: "Redesigned the flows of a mobile app and an admin dashboard, then built the dashboard's frontend.",
    },
  ],
};
