import { SITE_DESCRIPTION, SITE_TITLE } from "@/constants/metadata";
import type { Localized } from "@/lib/locale";

interface HomeCopy {
  metadata: { title: string; description: string };
  /** On a wide screen every part of the title gets its own line. */
  hero: { title: string[]; text: string };
}

export const homeCopy: Localized<HomeCopy> = {
  id: {
    metadata: { title: SITE_TITLE, description: SITE_DESCRIPTION },
    hero: {
      title: ["Closing nambah,", "kerjaan lebih mudah."],
      text: "Pasang AI di tools yang sudah kamu pakai tiap hari. Pilih satu, lihat caranya.",
    },
  },
  en: {
    metadata: {
      title: "Envien Studio: AI guides for business owners",
      description:
        "Free guides for putting AI to work in your business. Envien tries it first, then writes it down.",
    },
    hero: {
      title: ["More deals closed,", "less work to do."],
      text: "Put AI to work in the tools you already use every day. Pick one and see how.",
    },
  },
};
