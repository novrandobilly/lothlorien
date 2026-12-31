import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeGoogleSlidesContent } from "./constants";

interface ClaudeGoogleSlidesPageProps {
  locale: Locale;
}

export function ClaudeGoogleSlidesPage({ locale }: ClaudeGoogleSlidesPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-google-slides" content={claudeGoogleSlidesContent[locale]} />;
}

export default ClaudeGoogleSlidesPage;
