import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/envienstudio-logo-colored.svg";
import { GUIDE_SLUGS, guideCatalog, guidePath } from "@/constants/guides";
import { SITE_NAME } from "@/constants/metadata";
import { navigationCopy } from "@/constants/navigation";
import { localePath, type Locale } from "@/lib/locale";
import { ContactIcons } from "./ContactIcons";

const LINK_CLASS = "inline-block py-1 hover:text-[#A3431A]";

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const { links, homeLabel, footer } = navigationCopy[locale];

  return (
    <footer className="gutter flex flex-wrap justify-between gap-x-16 gap-y-9 bg-white py-11 text-[17px]">
      <div>
        <Link href={localePath(locale, "/")} aria-label={homeLabel} className="inline-block">
          <Image src={logo} alt="" className="h-12 w-auto" />
        </Link>
        <p className="heading mt-3 text-[21px] leading-snug">{footer.tagline}</p>
        <p className="mt-1 text-[15px]">
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
      </div>
      <FooterColumn title={footer.guides}>
        <ul className="grid grid-cols-2 gap-x-10">
          {GUIDE_SLUGS.map((slug) => (
            <li key={slug}>
              <Link href={guidePath(locale, slug)} className={LINK_CLASS}>
                {guideCatalog[slug].name.replace("Claude + ", "")}
              </Link>
            </li>
          ))}
        </ul>
      </FooterColumn>
      <FooterColumn title={footer.explore}>
        <ul className="grid grid-cols-2 gap-x-10">
          {links.map(({ label, path }) => (
            <li key={path}>
              <Link href={localePath(locale, path)} className={LINK_CLASS}>
                {path === "/guide" ? footer.allGuides : label}
              </Link>
            </li>
          ))}
        </ul>
      </FooterColumn>
      <FooterColumn title={footer.contact}>
        <div>
          <ContactIcons />
        </div>
      </FooterColumn>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  children: React.ReactNode;
}

function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <div>
      <h2 className="heading mb-1 text-[21px]">{title}</h2>
      {children}
    </div>
  );
}
