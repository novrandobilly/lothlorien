import { DeliverablesPageFeature } from "@/features/deliverables";
import { deliverablesMetadata } from "@/features/deliverables/metadata";

export const metadata = deliverablesMetadata("id");

export default function DeliverablesPageId() {
  return <DeliverablesPageFeature locale="id" />;
}
