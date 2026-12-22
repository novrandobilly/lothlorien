import type { Metadata } from "next";
import { HomePageFeature } from "@/features/home";
import { homeMetadata } from "@/features/home/metadata";

export const metadata: Metadata = homeMetadata("en");

export default function EnglishHomePage() {
  return <HomePageFeature locale="en" />;
}
