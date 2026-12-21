import type { Localized } from "@/lib/locale";

interface NavigationCopy {
  homeLabel: string;
  navLabel: string;
  links: { label: string; path: string }[];
  about: string;
  handle: string;
}

export const navigationCopy: Localized<NavigationCopy> = {
  id: {
    homeLabel: "Envien Studio, ke beranda",
    navLabel: "Utama",
    links: [
      { label: "Guide", path: "/#guide" },
      { label: "Jasa", path: "/#jasa" },
      { label: "Tentang", path: "/#tentang" },
    ],
    about: "Bekasi. Ditulis Envien, front-end developer tahun ketujuh.",
    handle: "@envienstudio",
  },
};
