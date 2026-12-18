import { DeliverablesPageFeature } from "@/features/deliverables";
import { deliverablesMetadata } from "@/features/deliverables/metadata";

export const metadata = deliverablesMetadata("en");

export default function DeliverablesPage() {
  return <DeliverablesPageFeature locale="en" />;
}
