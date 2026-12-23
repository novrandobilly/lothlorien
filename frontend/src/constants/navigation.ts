import type { Localized } from "@/lib/locale";

interface NavigationLink {
  label: string;
  path: string;
}

interface NavigationCopy {
  homeLabel: string;
  navLabel: string;
  languageLabel: string;
  links: NavigationLink[];
  footer: {
    tagline: string;
    guides: string;
    allGuides: string;
    explore: string;
    services: NavigationLink;
    consultation: NavigationLink;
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
      { label: "Tentang", path: "/about" },
    ],
    footer: {
      tagline: "AI yang kerja, kamu yang closing.",
      guides: "Guide",
      allGuides: "Semua guide",
      explore: "Jelajahi",
      services: { label: "Jasa", path: "/#jasa" },
      consultation: { label: "Konsultasi", path: "/#konsultasi" },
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
      { label: "About", path: "/about" },
    ],
    footer: {
      tagline: "AI does the work, you close the deal.",
      guides: "Guides",
      allGuides: "All guides",
      explore: "Explore",
      services: { label: "Services", path: "/#jasa" },
      consultation: { label: "Consultation", path: "/#konsultasi" },
      contact: "Contact",
    },
  },
};
