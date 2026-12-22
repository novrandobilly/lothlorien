import type { Metadata } from "next";
import { SITE_NAME } from "@/constants/metadata";
import type { Locale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { guideListPageCopy } from "./constants";

export function guideListMetadata(locale: Locale): Metadata {
  const { title, text } = guideListPageCopy[locale];
  return pageMetadata(locale, {
    path: "/guide",
    title: `${title} | ${SITE_NAME}`,
    description: text,
  });
}
