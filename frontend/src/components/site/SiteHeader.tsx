import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/envienstudio-logo-colored.svg";
import { navigationCopy } from "@/constants/navigation";
import { localePath, type Locale } from "@/lib/locale";

const LINK_CLASS = "py-[11px] hover:text-[#A3431A]";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const copy = navigationCopy[locale];

  return (
    <header className="gutter flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pt-5">
      <Link href={localePath(locale, "/")} aria-label={copy.homeLabel}>
        <Image src={logo} alt="" preload className="h-12 w-auto" />
      </Link>
      <nav aria-label={copy.navLabel} className="flex flex-wrap gap-x-7 text-lg font-bold">
        {copy.links.map(({ label, path }) => (
          <Link key={path} href={localePath(locale, path)} className={LINK_CLASS}>
            {label}
          </Link>
        ))}
        {/* Points to /en once the English pages exist. */}
        <a href="#" lang="en" className={LINK_CLASS}>
          English
        </a>
      </nav>
    </header>
  );
}
