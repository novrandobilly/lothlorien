import type { Metadata } from "next";
import { CITY_OG_IMAGE, SITE_NAME, SITE_URL } from "@/constants/metadata";
import type { Guide } from "@/content/guides";
import { localePath, type Locale } from "@/lib/locale";

export function guideMetadata(locale: Locale, { slug, name, subtitle }: Guide): Metadata {
  const title = `${name}: ${subtitle} | ${SITE_NAME}`;
  const url = `${SITE_URL}${localePath(locale, `/guide/${slug}`)}`;

  return {
    title,
    description: subtitle,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "id_ID",
      url,
      siteName: SITE_NAME,
      title,
      description: subtitle,
      images: [{ url: CITY_OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: subtitle, images: [CITY_OG_IMAGE] },
  };
}
