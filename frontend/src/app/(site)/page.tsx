import type { Metadata } from "next";
import { HomePageFeature } from "@/features/home";
import { homeMetadata } from "@/features/home/metadata";

export const metadata: Metadata = homeMetadata("id");

export default function HomePage() {
  return <HomePageFeature locale="id" />;
}
