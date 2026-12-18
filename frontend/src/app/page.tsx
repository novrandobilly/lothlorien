import { HomePageFeature } from "@/features/home";
import { homeMetadata } from "@/features/home/metadata";

export const metadata = homeMetadata("en");

export default function HomePage() {
  return <HomePageFeature locale="en" />;
}
