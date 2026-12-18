import type { Localized } from "@/lib/i18n";

export interface LostValueCopy {
  title: string;
  example: string;
  demoLink: string;
  supplierLink: string;
}

export const lostValueCopy: Localized<LostValueCopy> = {
  en: {
    title: "Add it up, and this is what left.",
    example: "Example: a tennis court that used to have 24 regulars.",
    demoLink: "See how it works",
    supplierLink: "Selling to businesses? See a supplier",
  },
  id: {
    title: "Kalau dihitung, segini yang hilang.",
    example: "Contoh: lapangan tenis yang dulu punya 24 customer rutin.",
    demoLink: "Lihat cara kerjanya",
    supplierLink: "Bisnis Anda supplier? Lihat contohnya",
  },
};
