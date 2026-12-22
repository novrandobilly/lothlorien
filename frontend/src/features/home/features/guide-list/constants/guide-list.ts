import type { Localized } from "@/lib/locale";

interface GuideListCopy {
  title: string;
  text: string;
  guides: { name: string; status: string }[];
}

export const guideListCopy: Localized<GuideListCopy> = {
  id: {
    title: "Semua guide",
    text: "Kalau belum dipakai Envien sendiri, guide-nya tidak terbit. Bagian yang gagal ikut ditulis.",
    guides: [
      { name: "Claude + Gmail", status: "Guide pertama" },
      { name: "Claude + Zoom", status: "Sedang dicoba" },
      { name: "Claude + Canva", status: "Masuk antrean" },
      { name: "Claude + Google Drive", status: "Masuk antrean" },
      { name: "Claude + Google Calendar", status: "Masuk antrean" },
      { name: "Claude + Notion", status: "Masuk antrean" },
    ],
  },
};
