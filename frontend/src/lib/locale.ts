// To add English: add "en" here. TypeScript then lists every copy file that still needs it.
export const LOCALES = ["id"] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T> = Record<Locale, T>;

const DEFAULT_LOCALE: Locale = "id";

/** Indonesian lives at the root, other languages under their own prefix. */
export function localePath(locale: Locale, path: string): string {
  return locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;
}
