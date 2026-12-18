import type { Metadata } from "next";
import { HOME_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { heroCopy } from "./features/empty-chair-hero/constants";

const title: Localized = {
  en: `We bring them back | ${SITE_NAME}`,
  id: `Yang hilang, kami bawa balik | ${SITE_NAME}`,
};

export function homeMetadata(locale: Locale): Metadata {
  const url = `${SITE_URL}${localePath(locale, "/")}`;
  const description = heroCopy[locale].body;
  const images = [{ url: HOME_OG_IMAGE, width: 1200, height: 630, alt: heroCopy[locale].imageAlt }];

  return {
    title: title[locale],
    description,
    alternates: {
      canonical: url,
      languages: { en: `${SITE_URL}/`, id: `${SITE_URL}/id`, "x-default": `${SITE_URL}/` },
    },
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url,
      siteName: SITE_NAME,
      title: title[locale],
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: title[locale], description, images },
  };
}
