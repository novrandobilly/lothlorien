import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeGoogleSheetsContent } from "./constants";

interface ClaudeGoogleSheetsPageProps {
  locale: Locale;
}

export function ClaudeGoogleSheetsPage({ locale }: ClaudeGoogleSheetsPageProps) {
  return <GuidePageFeature locale={locale} slug="claude-google-sheets" content={claudeGoogleSheetsContent[locale]} />;
}

export default ClaudeGoogleSheetsPage;
