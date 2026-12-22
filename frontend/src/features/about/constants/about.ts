import type { Localized } from "@/lib/locale";

interface AboutCopy {
  metadata: { title: string; description: string };
  hello: { title: string; text: string; bubble: string; photoAlt: string };
  story: { title: string; paragraphs: string[]; photoAlt: string };
  journeyTitle: string;
  works: { title: string; visit: string };
  closing: { title: string; text: string; button: string };
}

export const aboutCopy: Localized<AboutCopy> = {
  id: {
    metadata: {
      title: "Tentang Billy, orang di balik Envien Studio",
      description:
        "Stanislaus Billy Novrando, front-end developer dari Bekasi yang membangun Envien Studio.",
    },
    hello: {
      title: "Halo, saya Billy.",
      text: "Orang di balik Envien Studio. Saya front-end developer dari Bekasi, sudah masuk tahun ketujuh membangun aplikasi web dan mobile.",
      bubble: "Stanislaus Billy Novrando",
      photoAlt: "Billy tersenyum di meja kerja dengan laptop terbuka",
    },
    story: {
      title: "Kenapa ada Envien Studio",
      paragraphs: [
        "Buat saya, teknologi baru ada gunanya kalau menyelesaikan masalah orang. Jadi saya selalu mulai dengan mendengarkan: apa yang bikin repot, dan siapa yang mengerjakannya tiap hari.",
        "Tiga tahun terakhir saya belajar bekerja bareng AI lewat coba-coba dan salah-salah. Yang berhasil saya pakai sendiri, lalu saya tulis jadi guide di sini supaya kamu tidak perlu mulai dari nol.",
        "Saya juga tahu rasanya mengurus jualan sendiri. Waktu jualan bagel dan salt bread, saya bikin aplikasi pre-order-nya sendiri, lengkap dengan pembayaran QRIS dan slot per batch.",
      ],
      photoAlt: "Billy menjelaskan sesuatu lewat laptop",
    },
    journeyTitle: "Perjalanan saya",
    works: { title: "Yang pernah saya bangun", visit: "Lihat situsnya" },
    closing: {
      title: "Sekarang giliran kamu cerita.",
      text: "Bisnis kamu lagi di tahap apa, dan bagian mana yang paling bikin capek?",
      button: "Ceritakan bisnismu",
    },
  },
  en: {
    metadata: {
      title: "About Billy, the person behind Envien Studio",
      description:
        "Stanislaus Billy Novrando, a front-end developer from Bekasi, Indonesia, who builds Envien Studio.",
    },
    hello: {
      title: "Hi, I'm Billy.",
      text: "The person behind Envien Studio. I'm a front-end developer from Bekasi, Indonesia, in my seventh year of building web and mobile apps.",
      bubble: "Stanislaus Billy Novrando",
      photoAlt: "Billy smiling at a desk with an open laptop",
    },
    story: {
      title: "Why Envien Studio exists",
      paragraphs: [
        "To me, technology only matters when it solves a real problem for someone. So I always start by listening: what gets in the way, and who deals with it every day.",
        "For the past three years I have learned to work with AI by trying things and getting them wrong. What works, I use myself. Then I write it down as a guide here, so you don't have to start from zero.",
        "I also know what it is like to run your own sales. When I was selling bagels and salt bread, I built the pre-order app myself, with QRIS payments and slots for every batch.",
      ],
      photoAlt: "Billy explaining something over a laptop",
    },
    journeyTitle: "My road so far",
    works: { title: "Things I have built", visit: "Visit the site" },
    closing: {
      title: "Now it's your turn.",
      text: "Where is your business right now, and which part wears you out most?",
      button: "Tell me about your business",
    },
  },
};
