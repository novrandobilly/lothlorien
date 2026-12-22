import type { Metadata } from "next";
import { GuideListPageFeature } from "@/features/guide-list";
import { guideListMetadata } from "@/features/guide-list/metadata";

export const metadata: Metadata = guideListMetadata("id");

export default function GuideListPage() {
  return <GuideListPageFeature locale="id" />;
}
