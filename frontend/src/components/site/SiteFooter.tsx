import Image from "next/image";
import Link from "next/link";
import coloredLogo from "@/assets/envienstudio-logo-colored.svg";
import whiteLogo from "@/assets/envienstudio-logo-white.svg";
import { SITE_NAME } from "@/constants/metadata";
import { navigationCopy } from "@/constants/navigation";
import { localePath, type Locale } from "@/lib/locale";
import { ContactIcons } from "./ContactIcons";

interface SiteFooterProps {
  locale: Locale;
  /** Yellow and without the tagline: for the homepage, where the night city is right above. */
  sunny?: boolean;
}

export function SiteFooter({ locale, sunny = false }: SiteFooterProps) {
  const { homeLabel, footer } = navigationCopy[locale];

  return (
    // One row: logo, contact in the middle, copyright. On a phone the copyright gets its own row.
    <footer
      className={`gutter grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-7 sm:grid-cols-[1fr_auto_1fr] ${sunny ? "bg-sun" : "on-dark bg-ink text-white"}`}
    >
      <div>
        <Link href={localePath(locale, "/")} aria-label={homeLabel} className="inline-block align-middle">
          <Image src={sunny ? coloredLogo : whiteLogo} alt="" className="h-9 w-auto" />
        </Link>
        {!sunny && <p className="heading mt-2 hidden text-[17px] leading-snug desk:block">{footer.tagline}</p>}
      </div>
      <div className="flex items-center gap-x-4">
        <h2 className="heading text-[19px] leading-none">{footer.contact}</h2>
        <ContactIcons />
      </div>
      <p className="col-span-2 text-[15px] sm:col-span-1 sm:text-right">
        © {new Date().getFullYear()} {SITE_NAME}
      </p>
    </footer>
  );
}
