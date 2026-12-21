import type { Locale, Localized } from "@/lib/locale";
import { claudeGmail } from "./claude-gmail";
import type { Guide } from "./types";

export type * from "./types";

// A new guide: write its file next to claude-gmail.ts, add it here,
// and add its path to constants/guides.ts so the homepage links to it.
export const guides: Localized<Guide[]> = {
  id: [claudeGmail],
};

export function getGuide(locale: Locale, slug: string): Guide | undefined {
  return guides[locale].find((guide) => guide.slug === slug);
}
