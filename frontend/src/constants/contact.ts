import type { Localized } from "@/lib/i18n";

export const WHATSAPP_NUMBER = "6282130006695";

const AUDIT_MESSAGE: Localized = {
  en: "Hi Envien Studio, I would like the free lost-customer audit for my business.",
  id: "Halo Envien Studio, saya mau audit customer hilang yang gratis untuk bisnis saya.",
};

/** A WhatsApp chat with Envien Studio, with the first message already typed. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** The one call to action of the site: start the free audit in WhatsApp. */
export const AUDIT_URL: Localized = {
  en: whatsappUrl(AUDIT_MESSAGE.en),
  id: whatsappUrl(AUDIT_MESSAGE.id),
};

export const AUDIT_LABEL: Localized = {
  en: "Find my lost customers",
  id: "Cek customer yang hilang",
};

/** Says what happens after the tap. Goes under the audit button. */
export const AUDIT_NOTE: Localized = {
  en: "Free. Continues in WhatsApp.",
  id: "Gratis. Lanjut lewat WhatsApp.",
};

export interface SocialLink {
  name: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Instagram @envienstudio", url: "https://www.instagram.com/envienstudio/" },
  { name: "Instagram @envien.billy", url: "https://www.instagram.com/envien.billy/" },
  { name: "WhatsApp", url: `https://wa.me/${WHATSAPP_NUMBER}` },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/novrandobilly/" },
  { name: "GitHub", url: "https://github.com/novrandobilly" },
];
