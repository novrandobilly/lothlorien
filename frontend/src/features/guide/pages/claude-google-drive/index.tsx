import type { Locale } from "@/lib/locale";
import { GuidePageFeature } from "../..";
import { claudeGoogleDriveContent } from "./constants";

interface ClaudeGoogleDrivePageProps {
  locale: Locale;
}

export function ClaudeGoogleDrivePage({ locale }: ClaudeGoogleDrivePageProps) {
  return <GuidePageFeature locale={locale} slug="claude-google-drive" content={claudeGoogleDriveContent[locale]} />;
}

export default ClaudeGoogleDrivePage;
