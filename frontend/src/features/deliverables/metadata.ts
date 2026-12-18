import type { Metadata } from "next";
import { HOME_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { lostCustomerCheckCopy } from "./features/lost-customer-check/constants";

const title: Localized = {
  en: `Lost Customer Check | ${SITE_NAME}`,
  id: `Cek Customer Hilang | ${SITE_NAME}`,
};

export function deliverablesMetadata(locale: Locale): Metadata {
  const url = `${SITE_URL}${localePath(locale, "/deliverables")}`;
  const description = `${lostCustomerCheckCopy[locale].title} ${lostCustomerCheckCopy[locale].privacyTitle}`;

  return {
    title: title[locale],
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/deliverables`,
        id: `${SITE_URL}/id/deliverables`,
        "x-default": `${SITE_URL}/deliverables`,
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
