import Link from "next/link";
import { EnvienLogo } from "@/components/ui/EnvienLogo";
import { SOCIAL_LINKS } from "@/constants/contact";
import { navigationCopy, PRODUCT_LINKS, WORK_LINKS, type FooterLink } from "@/constants/navigation";
import { brandFont } from "@/constants/typography";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface FooterProps {
  locale?: Locale;
}

interface FooterColumnProps {
  id?: string;
  title: string;
  links: FooterLink[];
}

function FooterColumn({ id, title, links }: FooterColumnProps) {
  return (
    <div id={id} className="scroll-mt-10">
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-2">
        {links.map((link) => {
          const className = "inline-flex min-h-10 items-center text-(--soft) underline-offset-4 hover:text-(--text) hover:underline";
          return (
            <li key={link.href}>
              {link.href.startsWith("/") ? (
                <Link href={link.href} className={className}>
                  {link.label}
                </Link>
              ) : (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {link.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer({ locale = "en" }: FooterProps) {
  const copy = navigationCopy[locale];

  return (
    <footer data-light="morning" className={cn(brandFont.className, "text-[17px] leading-normal")}>
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <div>
            <Link href={localePath(locale, "/")} aria-label={copy.homeLabel} className="inline-block">
              <EnvienLogo alt="" className="h-11 w-auto" />
            </Link>
            <p className="mt-5 max-w-[34ch]">{copy.intro}</p>
          </div>
          {/* The case studies link back to /#work and /#products, so these ids stay. */}
          <FooterColumn id="work" title={copy.work} links={WORK_LINKS[locale]} />
          <FooterColumn id="products" title={copy.products} links={PRODUCT_LINKS} />
          <FooterColumn
            title={copy.connect}
            links={SOCIAL_LINKS.map(({ name, url }) => ({ label: name, href: url }))}
          />
        </div>
        <p className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-(--line) pt-6 text-(--soft)">
          <span>
            &copy; {new Date().getFullYear()} Envien Studio. {copy.rights}
          </span>
          <span>{copy.location}</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
