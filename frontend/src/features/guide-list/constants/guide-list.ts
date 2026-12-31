import type { Localized } from "@/lib/locale";

interface GuideListPageCopy {
  title: string;
  text: string;
  imageAlt: string;
}

export const guideListPageCopy: Localized<GuideListPageCopy> = {
  id: {
    title: "Semua guide",
    text: "Pilih tools yang paling sering kamu buka. Tiap guide membahas satu pekerjaan yang bisa dibantu AI, dari masalahnya sampai cara memasangnya.",
    imageAlt: "Jalan kota kecil dengan satu gedung untuk tiap tools",
  },
  en: {
    title: "All guides",
    text: "Pick the tool you open most. Each guide covers one job AI can help with, from the problem to the setup.",
    imageAlt: "The street of a small town with one building for each tool",
  },
};
