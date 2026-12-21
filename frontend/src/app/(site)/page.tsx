import type { Metadata } from "next";
import { HomePageFeature } from "@/features/home";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <HomePageFeature locale="id" />;
}
