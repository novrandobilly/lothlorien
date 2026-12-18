import type { Localized } from "@/lib/i18n";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCopy {
  title: string;
  items: FaqItem[];
  closingTitle: string;
  closingBody: string;
}

// Only states what has been decided. How audit data is stored and how long an audit takes
// are open decisions (see PRODUCT.md), so no answer here promises either.
export const faqCopy: Localized<FaqCopy> = {
  en: {
    title: "Before you send anything",
    items: [
      {
        question: "What happens with my customer data?",
        answer:
          "We use it to find who stopped buying and what they were worth. Names and data of your customers never appear in a case study. If you want to know more about how we handle it, ask us before you send anything.",
      },
      {
        question: "What does it cost?",
        answer:
          "The audit is free and comes before any deal. If you want to continue, we discuss the price with you in person. WhatsApp and server costs are yours.",
      },
      {
        question: "How much of my time does it take?",
        answer:
          "For the audit, you send an Excel file or your transaction notes. After that, your regular part is reading and approving draft messages. Tidying the data, the setup and the upkeep are our work.",
      },
      {
        question: "Will every customer come back?",
        answer:
          "No. Some have moved, some have changed their minds. You will see who returned and how many rupiah that brought in, so you can judge for yourself whether it is worth it.",
      },
    ],
    closingTitle: "Whose chair is empty at your place?",
    closingBody:
      "Send your Excel file or transaction notes. You get one page back: who left, and what they were worth in rupiah.",
  },
  id: {
    title: "Sebelum Anda mengirim apa pun",
    items: [
      {
        question: "Data customer saya dipakai untuk apa?",
        answer:
          "Untuk mencari siapa yang berhenti beli dan berapa nilainya. Nama dan data customer Anda tidak pernah ditampilkan di case study. Kalau ingin tahu lebih jauh cara kami memperlakukannya, tanyakan dulu sebelum mengirim apa pun.",
      },
      {
        question: "Berapa biayanya?",
        answer:
          "Auditnya gratis, sebelum ada kesepakatan apa pun. Kalau Anda mau lanjut, harganya kita bahas langsung. Biaya WhatsApp dan server ditanggung Anda.",
      },
      {
        question: "Berapa banyak waktu yang saya perlukan?",
        answer:
          "Untuk audit, Anda mengirim Excel atau catatan transaksi. Setelah itu, bagian rutin Anda adalah membaca dan menyetujui draft pesan. Merapikan data, memasang, dan merawat sistemnya kami yang kerjakan.",
      },
      {
        question: "Apakah semua customer pasti balik?",
        answer:
          "Tidak. Ada yang pindah, ada yang memang berubah pikiran. Anda akan melihat siapa yang balik dan berapa rupiah yang masuk, jadi Anda bisa menilai sendiri apakah ini sepadan.",
      },
    ],
    closingTitle: "Kursi siapa yang kosong di tempat Anda?",
    closingBody:
      "Kirim Excel atau catatan transaksi Anda. Anda terima satu halaman berisi siapa yang hilang dan berapa nilainya dalam rupiah.",
  },
};
