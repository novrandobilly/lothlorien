import Image from "next/image";
import nightImage from "@/assets/city/kota-malam.webp";
import { PillLink } from "@/components/site/PillLink";
import { WHATSAPP_URL } from "@/constants/contact";
import type { Locale } from "@/lib/locale";
import { closingCopy } from "./constants";

interface ClosingSectionProps {
  locale: Locale;
}

export function ClosingSection({ locale }: ClosingSectionProps) {
  const { title, button, imageAlt } = closingCopy[locale];

  return (
    <section
      id="kontak"
      className="on-dark relative h-[560px] overflow-hidden bg-[#33435F] desk:aspect-[20/9] desk:h-auto"
    >
      <Image
        src={nightImage}
        alt={imageAlt}
        unoptimized
        className="absolute inset-0 size-full object-cover object-[60%_50%]"
      />
      <div className="gutter relative pt-[clamp(40px,5vw,60px)]">
        <h2 className="heading mb-6 max-w-[12em] text-[clamp(42px,5.4vw,70px)] leading-[.98] text-white">
          {title}
        </h2>
        <PillLink href={WHATSAPP_URL} variant="sun">
          {button}
        </PillLink>
      </div>
    </section>
  );
}

export default ClosingSection;
