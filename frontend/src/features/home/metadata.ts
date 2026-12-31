import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { homeCopy } from "./constants";

export function homeMetadata(locale: Locale): Metadata {
  return pageMetadata(locale, { path: "/", ...homeCopy[locale].metadata });
}
