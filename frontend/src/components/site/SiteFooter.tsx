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
    <footer
      className={`gutter flex flex-wrap justify-between gap-x-16 gap-y-9 py-12 text-[17px] ${sunny ? "bg-sun" : "on-dark bg-ink text-white"}`}
    >
      <div>
        <Link href={localePath(locale, "/")} aria-label={homeLabel} className="inline-block">
          <Image src={sunny ? coloredLogo : whiteLogo} alt="" className="h-12 w-auto" />
        </Link>
        {!sunny && <p className="heading mt-3 text-[21px] leading-snug">{footer.tagline}</p>}
        <p className={`text-[15px] ${sunny ? "mt-3" : "mt-1"}`}>
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
      </div>
      <div>
        <h2 className="heading mb-1 text-[21px]">{footer.contact}</h2>
        <ContactIcons />
      </div>
    </footer>
  );
}
