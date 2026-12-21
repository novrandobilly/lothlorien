import Image from "next/image";
import logo from "@/assets/envienstudio-logo-colored.svg";
import { navigationCopy } from "@/constants/navigation";
import type { Locale } from "@/lib/locale";

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = navigationCopy[locale];

  return (
    <footer
      id="tentang"
      className="gutter flex flex-wrap justify-between gap-x-8 gap-y-2 bg-white pt-6 pb-8 text-[17px]"
    >
      <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2">
        <Image src={logo} alt="Envien Studio" className="h-[30px] w-auto" />
        <span>{copy.about}</span>
      </div>
      <span>{copy.handle}</span>
    </footer>
  );
}
