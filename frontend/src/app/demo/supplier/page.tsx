import { DemoPageFeature } from "@/features/demo";
import { demoMetadata } from "@/features/demo/metadata";

export const metadata = demoMetadata("en");

export default function SupplierDemoPage() {
  return <DemoPageFeature locale="en" business="supplier" />;
}
