import type { Localized } from "@/lib/locale";

interface NavigationCopy {
  homeLabel: string;
  navLabel: string;
  languageLabel: string;
  links: { label: string; path: string }[];
  footer: {
    tagline: string;
    guides: string;
    allGuides: string;
    explore: string;
    contact: string;
  };
}

export const navigationCopy: Localized<NavigationCopy> = {
  id: {
    homeLabel: "Envien Studio, ke beranda",
    navLabel: "Utama",
    languageLabel: "Bahasa",
    links: [
      { label: "Home", path: "/" },
      { label: "Guide", path: "/guide" },
      { label: "Jasa", path: "/#jasa" },
      { label: "Tentang", path: "/about" },
      { label: "Konsultasi", path: "/#konsultasi" },
    ],
    footer: {
      tagline: "AI yang kerja, kamu yang closing.",
      guides: "Guide",
      allGuides: "Semua guide",
      explore: "Jelajahi",
      contact: "Kontak",
    },
  },
  en: {
    homeLabel: "Envien Studio, to the homepage",
    navLabel: "Main",
    languageLabel: "Language",
    links: [
      { label: "Home", path: "/" },
      { label: "Guides", path: "/guide" },
      { label: "Services", path: "/#jasa" },
      { label: "About", path: "/about" },
      { label: "Consult", path: "/#konsultasi" },
    ],
    footer: {
      tagline: "AI does the work, you close the deal.",
      guides: "Guides",
      allGuides: "All guides",
      explore: "Explore",
      contact: "Contact",
    },
  },
};
