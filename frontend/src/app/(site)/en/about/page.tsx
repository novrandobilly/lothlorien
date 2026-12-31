import type { Metadata } from "next";
import { AboutPageFeature } from "@/features/about";
import { aboutMetadata } from "@/features/about/metadata";

export const metadata: Metadata = aboutMetadata("en");

export default function EnglishAboutPage() {
  return <AboutPageFeature locale="en" />;
}
