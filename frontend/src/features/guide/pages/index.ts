import type { ComponentType } from "react";
import type { GuideSlug } from "@/constants/guides";
import type { Locale } from "@/lib/locale";
import { ClaudeCanvaPage } from "./claude-canva";
import { ClaudeGmailPage } from "./claude-gmail";
import { ClaudeGoogleCalendarPage } from "./claude-google-calendar";
import { ClaudeGoogleDrivePage } from "./claude-google-drive";
import { ClaudeNotionPage } from "./claude-notion";
import { ClaudeZoomPage } from "./claude-zoom";

/** Every guide is its own page. The route picks one by its slug. */
export const guidePages: Record<GuideSlug, ComponentType<{ locale: Locale }>> = {
  "claude-gmail": ClaudeGmailPage,
  "claude-canva": ClaudeCanvaPage,
  "claude-google-drive": ClaudeGoogleDrivePage,
  "claude-google-calendar": ClaudeGoogleCalendarPage,
  "claude-notion": ClaudeNotionPage,
  "claude-zoom": ClaudeZoomPage,
};
