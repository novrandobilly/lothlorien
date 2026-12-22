import type { Localized } from "@/lib/locale";

interface ClosingCopy {
  title: string;
  button: string;
  imageAlt: string;
}

export const closingCopy: Localized<ClosingCopy> = {
  id: {
    title: "Lampu dimatikan, kerjaannya tetap jalan.",
    button: "Ceritakan bisnis kamu",
    imageAlt: "Kota yang sama saat malam, lampu gedung menyala",
  },
};
