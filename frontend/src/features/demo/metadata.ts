import type { Metadata } from "next";
import { HOME_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { demoCopy } from "./constants";

const description: Localized = {
  en: "A 90-second demo with sample data: who stopped buying, what they were worth, and how they come back.",
  id: "Demo 90 detik dengan data contoh: siapa yang berhenti beli, berapa nilainya, dan bagaimana mereka balik.",
};

/** Every variant of the demo points search engines to the main one in its language. */
export function demoMetadata(locale: Locale): Metadata {
  const title = `${demoCopy[locale].pageTitle} | ${SITE_NAME}`;
  const url = `${SITE_URL}${localePath(locale, "/demo")}`;

  return {
    title,
    description: description[locale],
    alternates: {
      canonical: url,
      languages: { en: `${SITE_URL}/demo`, id: `${SITE_URL}/id/demo` },
    },
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url,
      siteName: SITE_NAME,
      title,
      description: description[locale],
      images: [{ url: HOME_OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
  };
}
