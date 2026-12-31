export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T> = Record<Locale, T>;

const DEFAULT_LOCALE: Locale = "id";

/** Indonesian lives at the root, other languages under their own prefix. */
export function localePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  // "/" becomes "/en" and "/#jasa" becomes "/en#jasa".
  return `/${locale}${path}`.replace(/\/(?=#|$)/, "");
}

/** The path without its language, so the same page can be linked in another one. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  const hasPrefix = LOCALES.some((locale) => locale === first);
  return hasPrefix ? `/${rest.join("/")}` : pathname;
}

/** Tells search engines which pages are translations of each other. */
export function localeAlternates(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      ...Object.fromEntries(LOCALES.map((each) => [each, localePath(each, path)])),
      "x-default": path,
    },
  };
}
