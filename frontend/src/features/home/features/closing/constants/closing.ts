import type { Localized } from "@/lib/locale";

interface ClosingCopy {
  title: string;
  text: string;
  imageAlt: string;
}

export const closingCopy: Localized<ClosingCopy> = {
  id: {
    title: "Lampu dimatikan, kerjaannya tetap jalan.",
    text: "Ceritakan kondisi bisnis kamu sekarang. Kita cari bareng bagian mana yang paling dulu bisa dibantu AI.",
    imageAlt: "Kota yang sama saat malam, lampu gedung menyala",
  },
  en: {
    title: "Lights off, the work keeps going.",
    text: "Tell us how your business runs today. Together we find the part AI can help with first.",
    imageAlt: "The same town at night, with the lights on in the buildings",
  },
};
