import type { Localized } from "@/lib/i18n";

export interface FooterLink {
  label: string;
  href: string;
}

interface NavigationCopy {
  homeLabel: string;
  demo: string;
  calculator: string;
  intro: string;
  work: string;
  products: string;
  connect: string;
  location: string;
  rights: string;
}

export const navigationCopy: Localized<NavigationCopy> = {
  en: {
    homeLabel: "Envien Studio home",
    demo: "Demo",
    calculator: "Calculator",
    intro: "IT and AI for business growth. We start with the customers you already had.",
    work: "Our IT work",
    products: "Products and classes",
    connect: "Connect",
    location: "Jakarta, Indonesia",
    rights: "All rights reserved.",
  },
  id: {
    homeLabel: "Beranda Envien Studio",
    demo: "Demo",
    calculator: "Kalkulator",
    intro: "IT dan AI untuk pertumbuhan bisnis. Kami mulai dari customer yang dulu sudah Anda punya.",
    work: "Pekerjaan IT kami",
    products: "Produk dan kelas",
    connect: "Kontak",
    location: "Jakarta, Indonesia",
    rights: "Hak cipta dilindungi.",
  },
};

export const WORK_LINKS: Localized<FooterLink[]> = {
  en: [
    { label: "Online psychological assessment", href: "/projects/online-assessment" },
    { label: "Kickserve", href: "/projects/kickserve" },
    { label: "Bagels", href: "/projects/bagels" },
    { label: "Inti Dinamis website", href: "https://intidinamis.com" },
  ],
  id: [
    { label: "Asesmen psikologi online", href: "/projects/online-assessment" },
    { label: "Kickserve", href: "/projects/kickserve" },
    { label: "Bagels", href: "/projects/bagels" },
    { label: "Website Inti Dinamis", href: "https://intidinamis.com" },
  ],
};

export const PRODUCT_LINKS: FooterLink[] = [
  { label: "Petlogs", href: "https://rakuppi.com/petlogs/" },
  { label: "Academy: Kerja Bareng AI, Siapa Takut?", href: "/academy/strategic-ai-collaboration" },
];
