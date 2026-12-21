import type { Metadata } from "next";
import { HOME_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { demoCycleCopy } from "./features/demo-cycle/constants";

const title: Localized = {
  en: `Demo: winning customers back | ${SITE_NAME}`,
  id: `Demo: menyapa customer lama | ${SITE_NAME}`,
};

export function demoMetadata(locale: Locale): Metadata {
  const url = `${SITE_URL}${localePath(locale, "/demo")}`;
  const description = `${demoCycleCopy[locale].intro} ${demoCycleCopy[locale].badge}`;

  return {
    title: title[locale],
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/demo`,
        id: `${SITE_URL}/id/demo`,
        "x-default": `${SITE_URL}/demo`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url,
      siteName: SITE_NAME,
      title: title[locale],
      description,
      images: [{ url: HOME_OG_IMAGE, width: 1200, height: 630 }],
    },
  };
}
