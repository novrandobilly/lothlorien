export type Locale = "en" | "id";

export type Localized<T = string> = Record<Locale, T>;

/** English lives at the root, Indonesian under /id. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}
