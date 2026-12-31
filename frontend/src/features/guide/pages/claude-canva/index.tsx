import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeCanvaContent } from "./constants";

interface ClaudeCanvaPageProps {
  locale: Locale;
}

export function ClaudeCanvaPage({ locale }: ClaudeCanvaPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-canva" content={claudeCanvaContent[locale]} />;
}

export default ClaudeCanvaPage;
