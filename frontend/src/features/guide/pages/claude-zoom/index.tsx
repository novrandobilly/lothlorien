import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeZoomContent } from "./constants";

interface ClaudeZoomPageProps {
  locale: Locale;
}

export function ClaudeZoomPage({ locale }: ClaudeZoomPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-zoom" content={claudeZoomContent[locale]} />;
}

export default ClaudeZoomPage;
