import type { StaticImageData } from "next/image";
import assessment from "@/assets/about/karya-asesmen.webp";
import intiDinamis from "@/assets/about/karya-inti-dinamis.webp";
import kickserve from "@/assets/about/karya-kickserve.webp";
import petlogs from "@/assets/about/karya-petlogs.webp";
import type { Localized } from "@/lib/locale";

export interface Work {
  name: Localized<string>;
  text: Localized<string>;
  image: StaticImageData;
  /** A phone screenshot stands in the middle of its frame, a page fills it. */
  frame: "phone" | "page";
  url?: string;
}

export const works: Work[] = [
  {
    name: { id: "Psikotes online Inti Dinamis", en: "Inti Dinamis online assessment" },
    text: {
      id: "Tes psikologi yang tadinya di kertas jadi online, dengan skor otomatis dan laporan siap baca.",
      en: "Psychological tests moved from paper to online, with automatic scoring and finished reports.",
    },
    image: assessment,
    frame: "page",
  },
  {
    name: { id: "Situs Inti Dinamis", en: "Inti Dinamis website" },
    text: {
      id: "Situs perusahaan untuk bisnis training dan konsultan SDM.",
      en: "The company site of a training and HR consulting business.",
    },
    image: intiDinamis,
    frame: "page",
    url: "https://intidinamis.com",
  },
  {
    name: { id: "Kickserve", en: "Kickserve" },
    text: {
      id: "Pengatur jadwal main dan skor langsung untuk tenis, padel, dan badminton, sampai 32 pemain.",
      en: "Match scheduling and live scores for tennis, padel and badminton, for up to 32 players.",
    },
    image: kickserve,
    frame: "phone",
  },
  {
    name: { id: "Petlogs", en: "Petlogs" },
    text: {
      id: "Jurnal harian hewan peliharaan, dibuat bareng Rakuppi.",
      en: "A daily journal for pets, made together with Rakuppi.",
    },
    image: petlogs,
    frame: "phone",
  },
];
