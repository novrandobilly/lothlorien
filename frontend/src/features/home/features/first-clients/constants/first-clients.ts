import type { Localized } from "@/lib/i18n";

export const FIRST_CLIENT_SLOTS = 3;

export interface FirstClientsCopy {
  title: string;
  body: string;
  ours: { title: string; items: string[] };
  yours: { title: string; items: string[] };
  privacy: string;
}

export const firstClientsCopy: Localized<FirstClientsCopy> = {
  en: {
    title: "3 slots for first clients.",
    body: "This service is new, and we have no client results to show you yet. We would rather say so. So we are looking for three first clients to start with.",
    ours: {
      title: "What we do",
      items: [
        "Tidy up your customer data",
        "Prepare the greeting list and draft messages",
        "Set up and look after the system",
        "Report who came back and how many rupiah",
      ],
    },
    yours: {
      title: "What you do",
      items: [
        "Send your customer data on time",
        "Approve the draft messages regularly",
        "Cover the WhatsApp and server costs",
        "Give a testimonial, and let us use the results as a case study",
      ],
    },
    privacy: "The names and data of your customers never appear in a case study.",
  },
  id: {
    title: "3 slot untuk client pertama.",
    body: "Layanan ini masih baru, dan kami belum punya hasil client untuk ditunjukkan. Lebih baik kami bilang apa adanya. Karena itu kami mencari tiga client pertama untuk mulai bersama.",
    ours: {
      title: "Yang kami kerjakan",
      items: [
        "Merapikan data customer",
        "Menyiapkan daftar sapa dan draft pesan",
        "Memasang dan merawat sistem",
        "Melaporkan siapa yang balik dan berapa rupiah",
      ],
    },
    yours: {
      title: "Yang Anda lakukan",
      items: [
        "Mengirim data customer tepat waktu",
        "Menyetujui draft pesan secara rutin",
        "Menanggung biaya WhatsApp dan server",
        "Memberi testimonial dan izin memakai hasilnya sebagai case study",
      ],
    },
    privacy: "Nama dan data customer Anda tidak pernah ditampilkan di case study.",
  },
};
