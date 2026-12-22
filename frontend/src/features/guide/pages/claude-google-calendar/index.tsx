import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeGoogleCalendarContent } from "./constants";

interface ClaudeGoogleCalendarPageProps {
  locale: Locale;
}

export function ClaudeGoogleCalendarPage({ locale }: ClaudeGoogleCalendarPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-google-calendar" content={claudeGoogleCalendarContent[locale]} />;
}

export default ClaudeGoogleCalendarPage;
