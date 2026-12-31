import type { Metadata } from "next";
import { guideCatalog, type GuideSlug } from "@/constants/guides";
import { SITE_NAME } from "@/constants/metadata";
import type { Locale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export function guideMetadata(locale: Locale, slug: GuideSlug): Metadata {
  const { name, summary } = guideCatalog[slug];

  return pageMetadata(locale, {
    path: `/guide/${slug}`,
    title: `${name}: ${summary[locale]} | ${SITE_NAME}`,
    description: summary[locale],
    type: "article",
  });
}
