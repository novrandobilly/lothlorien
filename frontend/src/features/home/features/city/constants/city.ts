import type { GuideSlug } from "@/constants/guides";
import { LOCALES, type Locale, type Localized } from "@/lib/locale";
import kota from "./kota.json";

export interface Tool {
  id: string;
  label: string;
  complaint: string;
  guide: GuideSlug;
  /** Where the bubble points, as fractions of the city image. */
  pin: number[];
  /** Where the car parks, as an index in the road path. */
  roadIndex: number;
}

/** The problem each building opens with. */
const complaints: Localized<Record<GuideSlug, string>> = {
  id: {
    "claude-gmail": "Email klien penting tenggelam di antara promosi.",
    "claude-google-slides": "Presentasinya besok pagi, slide belum dibuat.",
    "claude-google-sheets": "Ada pelanggan yang berhenti beli, dan tidak ada yang sadar.",
    "claude-canva": "Desain promo baru dikerjakan malam sebelum tayang.",
    "claude-notion": "Cara kerja tim cuma ada di kepala satu orang.",
    "claude-zoom": "Rapat dengan klien selesai, catatannya tercecer.",
  },
  en: {
    "claude-gmail": "Important client emails get buried under promotions.",
    "claude-google-slides": "The presentation is tomorrow and the slides are not started.",
    "claude-google-sheets": "Some customers stopped buying, and nobody noticed.",
    "claude-canva": "Promo designs get made the night before they go live.",
    "claude-notion": "How the team works lives in one person's head.",
    "claude-zoom": "The client call is over and the notes are all over the place.",
  },
};

function toolsIn(locale: Locale): Tool[] {
  return kota.tools.map((tool) => {
    const guide = tool.guide as GuideSlug;
    return { ...tool, guide, complaint: complaints[locale][guide] };
  });
}

/** In street order, left to right. */
export const tools = Object.fromEntries(
  LOCALES.map((locale) => [locale, toolsIn(locale)]),
) as Localized<Tool[]>;

export const defaultToolIndex = kota.tools.findIndex(({ id }) => id === kota.defaultTool);

interface CityCopy {
  imageAlt: string;
  previous: string;
  next: string;
  view: string;
}

export const cityCopy: Localized<CityCopy> = {
  id: {
    imageAlt:
      "Kota kecil dengan enam gedung di sepanjang jalan: kantor pos untuk Gmail, gedung dengan map raksasa untuk Google Slides, gedung dengan jendela kotak-kotak untuk Google Sheets, studio lukis untuk Canva, tumpukan buku raksasa untuk Notion, dan studio video untuk Zoom",
    previous: "Tool sebelumnya",
    next: "Tool berikutnya",
    view: "Lihat guide",
  },
  en: {
    imageAlt:
      "A small town with six buildings along a road: a post office for Gmail, a building with a giant folder for Google Slides, a building with a grid of windows for Google Sheets, a paint studio for Canva, a stack of giant books for Notion, and a video studio for Zoom",
    previous: "Previous tool",
    next: "Next tool",
    view: "See the guide",
  },
};
