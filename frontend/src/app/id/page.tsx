import { HomePageFeature } from "@/features/home";
import { homeMetadata } from "@/features/home/metadata";

export const metadata = homeMetadata("id");

export default function HomePageId() {
  return <HomePageFeature locale="id" />;
}
