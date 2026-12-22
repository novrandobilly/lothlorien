import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/envienstudio-logo-colored.svg";
import { navigationCopy } from "@/constants/navigation";
import { localePath, type Locale } from "@/lib/locale";
import { LanguageToggle } from "./LanguageToggle";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const copy = navigationCopy[locale];

  return (
    <header className="gutter flex flex-wrap items-center gap-x-8 gap-y-1 pt-5">
      <Link href={localePath(locale, "/")} aria-label={copy.homeLabel} className="mr-auto">
        <Image src={logo} alt="" preload className="h-12 w-auto" />
      </Link>
      {/* Below desk: the links get a row of their own, below the logo and the flags. */}
      <nav
        aria-label={copy.navLabel}
        className="order-last flex w-full flex-wrap justify-between gap-x-2.5 text-[17px] font-bold sm:justify-start sm:gap-x-7 sm:text-lg desk:order-none desk:w-auto"
      >
        {copy.links.map(({ label, path }) => (
          <Link
            key={path}
            href={localePath(locale, path)}
            className="py-[9px] hover:text-[#A3431A]"
          >
            {label}
          </Link>
        ))}
      </nav>
      <LanguageToggle locale={locale} label={copy.languageLabel} />
    </header>
  );
}
