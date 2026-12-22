import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeNotionContent } from "./constants";

interface ClaudeNotionPageProps {
  locale: Locale;
}

export function ClaudeNotionPage({ locale }: ClaudeNotionPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-notion" content={claudeNotionContent[locale]} />;
}

export default ClaudeNotionPage;
