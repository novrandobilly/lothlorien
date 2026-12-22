import { PillLink } from "@/components/site/PillLink";
import { GITHUB_URL, LINKEDIN_URL } from "@/constants/contact";
import { localePath, type Locale } from "@/lib/locale";
import type { aboutCopy } from "../constants";

const PROFILES = [
  { name: "LinkedIn", href: LINKEDIN_URL },
  { name: "GitHub", href: GITHUB_URL },
];

interface ClosingSectionProps {
  locale: Locale;
  copy: (typeof aboutCopy)["id"]["closing"];
}

export function ClosingSection({ locale, copy: { title, text, button } }: ClosingSectionProps) {
  return (
    <section className="gutter bg-mint py-20">
      <h2 className="heading text-[clamp(38px,4.8vw,66px)] leading-none text-balance">{title}</h2>
      <p className="mt-4 mb-7 max-w-[34em] text-[21px] leading-normal text-pretty">{text}</p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <PillLink href={localePath(locale, "/#konsultasi")}>{button}</PillLink>
        {PROFILES.map(({ name, href }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener"
            className="py-2 text-lg font-extrabold underline underline-offset-4 hover:text-[#A3431A]"
          >
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
