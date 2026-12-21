import type { Localized } from "@/lib/i18n";
import type { Choice } from "./ChoiceGroup";

/** The owner picks how many come back. We never suggest a return rate. */
export const RETURN_SHARES: Localized<Choice[]> = {
  en: [
    { value: 0.05, label: "1 in 20" },
    { value: 0.1, label: "1 in 10" },
    { value: 0.2, label: "2 in 10" },
  ],
  id: [
    { value: 0.05, label: "1 dari 20" },
    { value: 0.1, label: "1 dari 10" },
    { value: 0.2, label: "2 dari 10" },
  ],
};

export const STARTING_SHARE = 0.1;

export const RETURN_SHARE_COPY: Localized<{ label: string; hint: string }> = {
  en: { label: "If this many come back", hint: "You choose. We don't promise how many return." },
  id: { label: "Kalau yang balik sebanyak", hint: "Anda yang pilih. Kami tidak menjanjikan berapa yang balik." },
};
