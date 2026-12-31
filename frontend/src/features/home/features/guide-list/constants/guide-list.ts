import type { Localized } from "@/lib/locale";

interface GuideListCopy {
  title: string;
  text: string;
  all: string;
}

export const guideListCopy: Localized<GuideListCopy> = {
  id: {
    title: "Kerjaan apa yang paling sering kamu ulang tiap minggu?",
    text: "Bisa jadi itu peluang AI pertama di bisnis kamu. Mulai dari tools yang paling dekat.",
    all: "Lihat semua guide",
  },
  en: {
    title: "What do you redo every single week?",
    text: "That could be the first place for AI in your business. Start with the tool closest to it.",
    all: "See all guides",
  },
};
