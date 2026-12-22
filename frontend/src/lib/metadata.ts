import type { Metadata } from "next";
import { CITY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import { localeAlternates, localePath, type Locale } from "./locale";

interface PageMetadata {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}

export function pageMetadata(
  locale: Locale,
  { path, title, description, type = "website" }: PageMetadata,
): Metadata {
  return {
    title,
    description,
    alternates: localeAlternates(locale, path),
    openGraph: {
      type,
      locale: locale === "id" ? "id_ID" : "en_US",
      url: `${SITE_URL}${localePath(locale, path)}`,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: CITY_OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [CITY_OG_IMAGE] },
  };
}
