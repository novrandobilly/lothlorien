import type { Metadata } from "next";
import { GUIDE_SLUGS, type GuideSlug } from "@/constants/guides";
import { guideMetadata } from "@/features/guide/metadata";
import { guidePages } from "@/features/guide/pages";

// Only the slugs below exist, so every slug that gets here is a GuideSlug.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/guide/[slug]">): Promise<Metadata> {
  return guideMetadata("en", (await params).slug as GuideSlug);
}

export default async function EnglishGuidePage({ params }: PageProps<"/en/guide/[slug]">) {
  const Page = guidePages[(await params).slug as GuideSlug];
  return <Page locale="en" />;
}
