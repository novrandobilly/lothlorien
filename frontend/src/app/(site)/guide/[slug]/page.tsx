import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/content/guides";
import { GuidePageFeature } from "@/features/guide";
import { guideMetadata } from "@/features/guide/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.id.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/guide/[slug]">): Promise<Metadata> {
  const guide = getGuide("id", (await params).slug);
  return guide ? guideMetadata("id", guide) : {};
}

export default async function GuidePage({ params }: PageProps<"/guide/[slug]">) {
  const guide = getGuide("id", (await params).slug);
  if (!guide) notFound();
  return <GuidePageFeature locale="id" guide={guide} />;
}
