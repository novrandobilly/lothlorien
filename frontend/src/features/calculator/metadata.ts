import type { Metadata } from "next";
import { HOME_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { lostCustomerCheckCopy } from "./features/lost-customer-check/constants";

const title: Localized = {
  en: `Lost customer calculator | ${SITE_NAME}`,
  id: `Kalkulator customer hilang | ${SITE_NAME}`,
};

export function calculatorMetadata(locale: Locale): Metadata {
  const url = `${SITE_URL}${localePath(locale, "/calculator")}`;
  const description = `${lostCustomerCheckCopy[locale].intro} ${lostCustomerCheckCopy[locale].privacy}`;

  return {
    title: title[locale],
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/calculator`,
        id: `${SITE_URL}/id/calculator`,
        "x-default": `${SITE_URL}/calculator`,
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
