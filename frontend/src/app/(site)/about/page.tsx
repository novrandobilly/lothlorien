import type { Metadata } from "next";
import { AboutPageFeature } from "@/features/about";
import { aboutMetadata } from "@/features/about/metadata";

export const metadata: Metadata = aboutMetadata("id");

export default function AboutPage() {
  return <AboutPageFeature locale="id" />;
}
