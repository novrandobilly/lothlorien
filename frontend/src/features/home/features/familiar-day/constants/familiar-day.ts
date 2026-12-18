import type { Localized } from "@/lib/i18n";

export interface FamiliarDayCopy {
  title: string;
  moments: string[];
}

export const familiarDayCopy: Localized<FamiliarDayCopy> = {
  en: {
    title: "You may know this day.",
    moments: [
      "Tuesday evening. Someone who always comes is not there. You count back, and it has been four months.",
      "Their number is in WhatsApp. The receipts are in a drawer. The name is in an Excel file, somewhere.",
      "You mean to say hello. Then an order comes in, someone calls in sick, and it is night again.",
    ],
  },
  id: {
    title: "Anda mungkin kenal hari seperti ini.",
    moments: [
      "Selasa malam. Orang yang biasanya datang tidak ada. Anda hitung lagi, ternyata sudah empat bulan.",
      "Nomornya ada di WhatsApp. Notanya di laci. Namanya di Excel, entah di baris berapa.",
      "Anda mau menyapa. Lalu ada pesanan masuk, ada karyawan izin, dan hari sudah malam lagi.",
    ],
  },
};
