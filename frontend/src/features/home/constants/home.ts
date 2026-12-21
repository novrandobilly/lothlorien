import type { Localized } from "@/lib/locale";

interface HomeCopy {
  hero: { title: string; text: string };
}

export const homeCopy: Localized<HomeCopy> = {
  id: {
    hero: {
      title: "Pilih bisnis kamu, temukan guide AI-nya.",
      text: "Guide gratis untuk memasang AI di bisnis. Envien mencobanya dulu, baru menuliskannya.",
    },
  },
};
