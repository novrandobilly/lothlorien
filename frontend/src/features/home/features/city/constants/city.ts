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
    "claude-canva": "Desain promo baru dikerjakan malam sebelum tayang.",
    "claude-google-drive": "Laporan penjualan masih disalin satu per satu.",
    "claude-google-calendar": "Jadwal bentrok karena dicatat di chat.",
    "claude-notion": "Cara kerja tim cuma ada di kepala satu orang.",
    "claude-zoom": "Rapat dengan klien selesai, catatannya tercecer.",
  },
  en: {
    "claude-gmail": "Important client emails get buried under promotions.",
    "claude-canva": "Promo designs get made the night before they go live.",
    "claude-google-drive": "Sales reports are still copied over one by one.",
    "claude-google-calendar": "Bookings clash because they live in a chat.",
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
      "Kota kecil dengan enam gedung di sepanjang jalan: kantor pos untuk Gmail, studio lukis untuk Canva, gudang untuk Google Drive, gedung kalender untuk Google Calendar, tumpukan buku raksasa untuk Notion, dan studio video untuk Zoom",
    previous: "Tool sebelumnya",
    next: "Tool berikutnya",
    view: "Lihat guide",
  },
  en: {
    imageAlt:
      "A small town with six buildings along a road: a post office for Gmail, a paint studio for Canva, a storage building for Google Drive, a calendar for Google Calendar, a stack of giant books for Notion, and a video studio for Zoom",
    previous: "Previous tool",
    next: "Next tool",
    view: "See the guide",
  },
};
