import { DemoPageFeature } from "@/features/demo";
import { demoMetadata } from "@/features/demo/metadata";

export const metadata = demoMetadata("id");

export default function DemoPageId() {
  return <DemoPageFeature locale="id" business="tennis" />;
}
