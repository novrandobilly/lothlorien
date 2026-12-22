import type { Localized } from "@/lib/locale";
import kota from "./kota.json";

export interface Tool {
  id: string;
  label: string;
  complaint: string;
  /** "Claude + Gmail", or a "[placeholder]". */
  guide: string;
  status: string;
  /** Where the bubble points, as fractions of the city image. */
  pin: number[];
  /** Where the car parks, as an index in the road path. */
  roadIndex: number;
}

/** In street order, left to right. */
export const tools: Localized<Tool[]> = { id: kota.tools };

export const defaultToolIndex = kota.tools.findIndex(
  ({ id }) => id === kota.defaultTool,
);

interface CityCopy {
  imageAlt: string;
  previous: string;
  next: string;
  read: string;
  request: string;
}

export const cityCopy: Localized<CityCopy> = {
  id: {
    imageAlt:
      "Kota kecil dengan enam gedung di sepanjang jalan: kantor pos untuk Gmail, studio lukis untuk Canva, gudang untuk Google Drive, gedung kalender untuk Google Calendar, tumpukan buku raksasa untuk Notion, dan studio video untuk Zoom",
    previous: "Tool sebelumnya",
    next: "Tool berikutnya",
    read: "Baca guide ini",
    request: "Minta yang ini didahulukan",
  },
};
