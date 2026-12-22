import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeGmailContent } from "./constants";

interface ClaudeGmailPageProps {
  locale: Locale;
}

export function ClaudeGmailPage({ locale }: ClaudeGmailPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-gmail" content={claudeGmailContent[locale]} />;
}

export default ClaudeGmailPage;
