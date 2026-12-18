import { DemoPageFeature } from "@/features/demo";
import { demoMetadata } from "@/features/demo/metadata";

export const metadata = demoMetadata("id");

export default function SupplierDemoPageId() {
  return <DemoPageFeature locale="id" business="supplier" />;
}
