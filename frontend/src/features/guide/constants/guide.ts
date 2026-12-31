import type { Localized } from "@/lib/locale";

/** Labels every guide shares. What a guide says lives in ../pages. */
interface GuideCopy {
  requirements: string;
  contents: string;
  copyPrompt: string;
  copied: string;
  /** Small print under every prompt. */
  promptNote: string;
  updates: string;
  related: string;
}

export const guideCopy: Localized<GuideCopy> = {
  id: {
    requirements: "Yang diperlukan",
    contents: "Isi guide",
    copyPrompt: "Salin prompt",
    copied: "Tersalin",
    promptNote: "Ini hanya contoh. Silakan pakai kata-katamu sendiri.",
    updates: "Riwayat update",
    related: "Mungkin kamu juga perlu",
  },
  en: {
    requirements: "What you need",
    contents: "In this guide",
    copyPrompt: "Copy prompt",
    copied: "Copied",
    promptNote: "This is only an example. Feel free to use your own words.",
    updates: "Update history",
    related: "You might also need",
  },
};
