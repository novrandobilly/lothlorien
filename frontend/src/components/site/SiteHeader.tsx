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
    <header className="gutter flex flex-wrap items-center gap-x-6 gap-y-1 pt-[15px]">
      <Link href={localePath(locale, "/")} aria-label={copy.homeLabel} className="mr-auto">
        <Image src={logo} alt="" preload className="h-9 w-auto" />
      </Link>
      {/* Below desk: the links get a row of their own, below the logo and the flags. */}
      <nav
        aria-label={copy.navLabel}
        className="order-last flex w-full flex-wrap gap-x-[22px] text-[15px] font-bold desk:text-sm desk:order-none desk:w-auto"
      >
        {copy.links.map(({ label, path }) => (
          <Link
            key={path}
            href={localePath(locale, path)}
            className="py-2 hover:text-[#A3431A]"
          >
            {label}
          </Link>
        ))}
      </nav>
      <LanguageToggle locale={locale} label={copy.languageLabel} />
    </header>
  );
}
