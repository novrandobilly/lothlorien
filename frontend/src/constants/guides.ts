import type { StaticImageData } from "next/image";
import calendar from "@/assets/city/dekat-calendar.webp";
import canva from "@/assets/city/dekat-canva.webp";
import drive from "@/assets/city/dekat-drive.webp";
import gmail from "@/assets/city/dekat-gmail.webp";
import notion from "@/assets/city/dekat-notion.webp";
import zoom from "@/assets/city/dekat-zoom.webp";
import { localePath, type Locale, type Localized } from "@/lib/locale";

/** Guides that are written. Only these have a page. */
export const LIVE_GUIDE_SLUGS = [
  "claude-gmail",
  "claude-google-slides",
  "claude-google-sheets",
] as const;
/** Shown everywhere as "coming soon", without a link. To publish one, move it to the list above. */
const COMING_SOON_SLUGS = ["claude-canva", "claude-notion", "claude-zoom"] as const;

/** In the order they are listed everywhere, which is also the street order of the city. */
export const GUIDE_SLUGS = [...LIVE_GUIDE_SLUGS, ...COMING_SOON_SLUGS] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export function isLive(slug: GuideSlug): boolean {
  return LIVE_GUIDE_SLUGS.some((live) => live === slug);
}

export const comingSoonLabel: Localized<string> = { id: "Segera hadir", en: "Coming soon" };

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
      id: "Memilah email penting dengan AI",
      en: "Find the emails that matter with AI",
    },
    image: gmail,
    imageAlt: {
      id: "Kantor pos dengan surat beterbangan",
      en: "A post office with letters flying around",
    },
  },
  // Borrows the storage building until it has its own.
  "claude-google-slides": {
    name: "Claude + Google Slides",
    summary: {
      id: "Dari data jadi slide, sampai siap presentasi",
      en: "From data to slides, and ready to present",
    },
    image: drive,
    imageAlt: {
      id: "Gedung dengan map raksasa berisi lembaran di atap",
      en: "A building with a giant folder of sheets on its roof",
    },
  },
  // Borrows the calendar building until it has its own.
  "claude-google-sheets": {
    name: "Claude + Google Sheets",
    summary: {
      id: "Merapikan data dan menemukan pelanggan yang berhenti beli",
      en: "Clean up your data and find customers who stopped buying",
    },
    image: calendar,
    imageAlt: {
      id: "Gedung dengan jendela kotak-kotak seperti tabel",
      en: "A building with a grid of windows, like a table",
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
