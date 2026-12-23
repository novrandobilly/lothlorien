import type { Localized } from "@/lib/locale";

interface TextLink {
  label: string;
  href: string;
}

/** Plain text with links in between. */
export type RichText = (string | TextLink)[];

interface AboutCopy {
  metadata: { title: string; description: string };
  hello: { title: string; text: string; photoAlt: string };
  story: { title: string; paragraphs: RichText[]; button: string };
}

const INTI_DINAMIS: TextLink = { label: "Inti Dinamis", href: "https://intidinamis.com" };
const KICKSERVE: TextLink = { label: "Kickserve", href: "https://kickserve.envienstudio.com" };

export const aboutCopy: Localized<AboutCopy> = {
  id: {
    metadata: {
      title: "Tentang Billy, orang di balik Envien Studio",
      description:
        "Kenalan dengan Billy, yang bikin aplikasi, nulis guide AI, dan bantu pemilik bisnis memasangnya.",
    },
    hello: {
      title: "Halo, saya Billy.",
      text: "Orang di balik Envien Studio. Saya bikin aplikasi, nulis guide AI, dan bantu pemilik bisnis memasangnya di kerjaan sehari-hari.",
      photoAlt: "Billy berjaket biru di atas bukit, dengan gunung di belakangnya",
    },
    story: {
      title: "Cerita saya",
      paragraphs: [
        [
          "Buat saya, teknologi baru ada gunanya kalau menyelesaikan masalah orang. Jadi saya selalu mulai dengan mendengarkan: apa yang bikin repot, dan siapa yang mengerjakannya tiap hari.",
        ],
        [
          "Sejak September 2022 saya bekerja di Transfez sebagai Senior Frontend Engineer, menangani aplikasi mobile dan web. Sebelumnya saya sempat di Swadeli, merancang ulang alur aplikasi mobile dan dashboard admin mereka, lalu membangun frontend dashboard-nya.",
        ],
        [
          "Di luar itu, saya juga membangun beberapa hal sendiri. Untuk ",
          INTI_DINAMIS,
          ", perusahaan training dan konsultan SDM, saya membuat situsnya dan memindahkan psikotes mereka dari kertas ke online, lengkap dengan skor otomatis dan laporan siap baca. Ada juga ",
          KICKSERVE,
          ", pengatur jadwal main dan skor langsung untuk tenis, padel, dan badminton.",
        ],
        [
          "Saya juga tahu rasanya mengurus jualan sendiri. Waktu jualan bagel dan salt bread, saya bikin aplikasi pre-order-nya sendiri, dengan pembayaran QRIS dan slot per batch.",
        ],
        [
          "Tiga tahun terakhir saya belajar bekerja bareng AI lewat coba-coba dan salah-salah. Yang berhasil saya pakai sendiri, lalu saya tulis jadi guide di Envien Studio, supaya kamu tidak perlu mulai dari nol.",
        ],
      ],
      button: "Ceritakan bisnismu",
    },
  },
  en: {
    metadata: {
      title: "About Billy, the person behind Envien Studio",
      description:
        "Meet Billy, who builds apps, writes AI guides, and helps business owners put them to work.",
    },
    hello: {
      title: "Hi, I'm Billy.",
      text: "The person behind Envien Studio. I build apps, write AI guides, and help business owners put them to work every day.",
      photoAlt: "Billy in a blue jacket on a hill, with a mountain behind him",
    },
    story: {
      title: "My story",
      paragraphs: [
        [
          "To me, technology only matters when it solves a real problem for someone. So I always start by listening: what gets in the way, and who deals with it every day.",
        ],
        [
          "Since September 2022 I have worked at Transfez as a Senior Frontend Engineer, on the mobile and web apps. Before that I spent a short time at Swadeli, where I redesigned the flows of their mobile app and admin dashboard, then built the dashboard's frontend.",
        ],
        [
          "Outside of that, I build things of my own. For ",
          INTI_DINAMIS,
          ", a training and HR consulting company, I made the website and moved their psychological tests from paper to online, with automatic scoring and finished reports. There is also ",
          KICKSERVE,
          ", which handles match scheduling and live scores for tennis, padel and badminton.",
        ],
        [
          "I also know what it is like to run your own sales. When I was selling bagels and salt bread, I built the pre-order app myself, with QRIS payments and slots for every batch.",
        ],
        [
          "For the past three years I have learned to work with AI by trying things and getting them wrong. What works, I use myself. Then I write it down as a guide at Envien Studio, so you don't have to start from zero.",
        ],
      ],
      button: "Tell me about your business",
    },
  },
};
