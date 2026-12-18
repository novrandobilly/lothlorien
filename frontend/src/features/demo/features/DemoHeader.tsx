"use client";

import Link from "next/link";
import { SAMPLE_LABEL, sampleBusinesses } from "@/components/retention/constants";
import type { BusinessId } from "@/components/retention/types";
import { EnvienLogo } from "@/components/ui/EnvienLogo";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { demoCopy, SCENES, type SceneId } from "../constants";

interface DemoHeaderProps {
  locale: Locale;
  business: BusinessId;
  scene: SceneId;
  isDark: boolean;
  /** Path of this demo in English; the other language derives from it. */
  path: string;
  onBusinessChange: (business: BusinessId) => void;
  onSceneChange: (scene: SceneId) => void;
}

const choice = "min-h-11 cursor-pointer px-1 underline-offset-[6px]";

export function DemoHeader({
  locale,
  business,
  scene,
  isDark,
  path,
  onBusinessChange,
  onSceneChange,
}: DemoHeaderProps) {
  const copy = demoCopy[locale];
  const other: Locale = locale === "en" ? "id" : "en";
  const sceneIndex = SCENES.indexOf(scene);

  return (
    <header className="mx-auto w-full max-w-7xl px-5 pt-4 sm:px-8 lg:px-12 lg:pt-6">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <Link href={localePath(locale, "/")} aria-label={copy.homeLabel} className="flex min-h-11 items-center">
          <EnvienLogo alt="" variant={isDark ? "white" : "colored"} className="h-9 w-auto lg:h-10" />
        </Link>
        <p className="ml-auto text-(--soft)">{SAMPLE_LABEL[locale]}</p>
        <div
          role="group"
          aria-label={copy.businessLabel}
          className="order-last flex w-full gap-5 sm:order-none sm:w-auto"
        >
          {Object.values(sampleBusinesses).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === business}
              onClick={() => onBusinessChange(item.id)}
              className={cn(choice, item.id === business ? "font-semibold underline decoration-2" : "text-(--soft) hover:text-(--text)")}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>
        <Link
          href={localePath(other, path)}
          hrefLang={other}
          lang={other}
          prefetch={false}
          className={cn(choice, "flex items-center text-(--soft) hover:text-(--text)")}
        >
          {other === "id" ? "Indonesia" : "English"}
        </Link>
      </div>

      <nav aria-label={copy.scenesLabel} className="mt-3 lg:mt-5">
        <ol className="grid grid-cols-4 gap-1.5 sm:gap-3">
          {SCENES.map((id, index) => (
            <li key={id}>
              <button
                type="button"
                aria-current={id === scene ? "step" : undefined}
                onClick={() => onSceneChange(id)}
                className={cn(
                  "min-h-11 w-full cursor-pointer border-t-2 pt-2 text-left leading-tight transition-colors duration-300",
                  index <= sceneIndex ? "border-(--text)" : "border-(--line)",
                  id === scene ? "font-semibold" : "text-(--soft) hover:text-(--text)",
                )}
              >
                {copy.tabs[id]}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}
