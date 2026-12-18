import { DemoPageFeature } from "@/features/demo";
import { demoMetadata } from "@/features/demo/metadata";

export const metadata = demoMetadata("en");

export default function DemoPage() {
  return <DemoPageFeature locale="en" business="tennis" />;
}
