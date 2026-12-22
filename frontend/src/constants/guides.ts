import type { StaticImageData } from "next/image";
import calendar from "@/assets/city/dekat-calendar.webp";
import canva from "@/assets/city/dekat-canva.webp";
import drive from "@/assets/city/dekat-drive.webp";
import gmail from "@/assets/city/dekat-gmail.webp";
import notion from "@/assets/city/dekat-notion.webp";
import zoom from "@/assets/city/dekat-zoom.webp";
import { localePath, type Locale, type Localized } from "@/lib/locale";

/** In the order they are listed everywhere, which is also the street order of the city. */
export const GUIDE_SLUGS = [
  "claude-gmail",
  "claude-canva",
  "claude-google-drive",
  "claude-google-calendar",
  "claude-notion",
  "claude-zoom",
] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];

interface GuideSummary {
  /** "Claude + Gmail". Icons follow from the name. */
  name: string;
  summary: Localized<string>;
  image: StaticImageData;
  imageAlt: Localized<string>;
}

/** What other pages show of a guide. The guide itself is in features/guide/pages. */
export const guideCatalog: Record<GuideSlug, GuideSummary> = {
  "claude-gmail": {
    name: "Claude + Gmail",
    summary: {
      id: "Memilah dan membalas email dengan AI",
      en: "Sort and answer email with AI",
    },
    image: gmail,
    imageAlt: {
      id: "Kantor pos dengan surat beterbangan",
      en: "A post office with letters flying around",
    },
  },
  "claude-canva": {
    name: "Claude + Canva",
    summary: {
      id: "Menyiapkan desain promo dengan AI",
      en: "Prepare promo designs with AI",
    },
    image: canva,
    imageAlt: {
      id: "Studio lukis dengan palet raksasa di atap",
      en: "A paint studio with a giant palette on its roof",
    },
  },
  "claude-google-drive": {
    name: "Claude + Google Drive",
    summary: {
      id: "Menyusun laporan dari file yang tersebar",
      en: "Build reports from scattered files",
    },
    image: drive,
    imageAlt: {
      id: "Gudang dengan map raksasa di atap",
      en: "A storage building with a giant folder on its roof",
    },
  },
  "claude-google-calendar": {
    name: "Claude + Google Calendar",
    summary: {
      id: "Mengatur jadwal tanpa bentrok",
      en: "Plan a schedule without clashes",
    },
    image: calendar,
    imageAlt: {
      id: "Gedung berbentuk kalender",
      en: "A building shaped like a calendar",
    },
  },
  "claude-notion": {
    name: "Claude + Notion",
    summary: {
      id: "Menyimpan cara kerja tim di satu tempat",
      en: "Keep how your team works in one place",
    },
    image: notion,
    imageAlt: {
      id: "Gedung dari tumpukan buku raksasa",
      en: "A building made of giant stacked books",
    },
  },
  "claude-zoom": {
    name: "Claude + Zoom",
    summary: {
      id: "Mengubah rapat jadi catatan dan tindak lanjut",
      en: "Turn meetings into notes and next steps",
    },
    image: zoom,
    imageAlt: {
      id: "Studio video dengan kamera raksasa di atap",
      en: "A video studio with a giant camera on its roof",
    },
  },
};

export function guidePath(locale: Locale, slug: GuideSlug): string {
  return localePath(locale, `/guide/${slug}`);
}
