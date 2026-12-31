import type { ComponentType } from "react";
import type { GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { ClaudeCanvaPage } from "./claude-canva";
import { ClaudeGmailPage } from "./claude-gmail";
import { ClaudeGoogleSheetsPage } from "./claude-google-sheets";
import { ClaudeGoogleSlidesPage } from "./claude-google-slides";
import { ClaudeNotionPage } from "./claude-notion";
import { ClaudeZoomPage } from "./claude-zoom";

/** Every guide is its own page. The route picks one by its slug. */
export const guidePages: Record<GuideSlug, ComponentType<{ locale: Locale }>> = {
  "claude-gmail": ClaudeGmailPage,
  "claude-canva": ClaudeCanvaPage,
  "claude-google-slides": ClaudeGoogleSlidesPage,
  "claude-google-sheets": ClaudeGoogleSheetsPage,
  "claude-notion": ClaudeNotionPage,
  "claude-zoom": ClaudeZoomPage,
};
