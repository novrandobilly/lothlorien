import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { aboutCopy } from "./constants";

export function aboutMetadata(locale: Locale): Metadata {
  return pageMetadata(locale, { path: "/about", ...aboutCopy[locale].metadata });
}
