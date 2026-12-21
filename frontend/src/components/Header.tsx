import Link from "next/link";
import { EnvienLogo } from "@/components/ui/EnvienLogo";
import { navigationCopy } from "@/constants/navigation";
import { brandFont } from "@/constants/typography";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale?: Locale;
  /** Matches what lies underneath: the dark hero or a light page. */
  tone?: "onDark" | "onLight";
  /** English path of the current page. Set it only when the page exists in both languages. */
  translatedPath?: string;
}

export function Header({ locale = "en", tone = "onLight", translatedPath }: HeaderProps) {
  const copy = navigationCopy[locale];
  const other: Locale = locale === "en" ? "id" : "en";
  const linkClass = "flex min-h-11 items-center underline-offset-[6px] hover:underline";

  return (
    <header
      className={cn(
        brandFont.className,
        "absolute inset-x-0 top-0 z-20 text-[17px]",
        tone === "onDark" ? "text-white" : "text-ink",
      )}
    >
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-6 px-5 pt-4 sm:px-8 lg:px-[5vw] lg:pt-7">
        <Link href={localePath(locale, "/")} aria-label={copy.homeLabel} className="flex min-h-11 items-center">
          <EnvienLogo
            alt=""
            variant={tone === "onDark" ? "white" : "colored"}
            loading="eager"
            className="h-9 w-auto lg:h-11"
          />
        </Link>
        <nav className="flex items-center gap-5 font-medium sm:gap-8">
          <Link href={localePath(locale, "/demo")} className={linkClass}>
            {copy.demo}
          </Link>
          <Link href={localePath(locale, "/calculator")} className={linkClass}>
            {copy.calculator}
          </Link>
          {translatedPath && (
            <Link href={localePath(other, translatedPath)} hrefLang={other} lang={other} className={linkClass}>
              {other === "id" ? "Indonesia" : "English"}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
