import type { Localized } from "@/lib/locale";

interface HomeCopy {
  hero: { title: string; text: string };
}

export const homeCopy: Localized<HomeCopy> = {
  id: {
    hero: {
      title: "Pilih tools kamu, temukan guide AI-nya.",
      text: "Guide gratis untuk memasang Claude di tools kamu. Envien mencobanya dulu, baru menuliskannya.",
    },
  },
};
