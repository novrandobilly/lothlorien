import Image from "next/image";
import nightImage from "@/assets/city/kota-malam.webp";
import type { Locale } from "@/lib/locale";
import { closingCopy, formCopy } from "./constants";
import { ConsultationForm } from "./features/ConsultationForm";

interface ClosingSectionProps {
  locale: Locale;
}

export function ClosingSection({ locale }: ClosingSectionProps) {
  const { title, text, imageAlt } = closingCopy[locale];

  return (
    // The night image fades into this color at its top.
    <section id="konsultasi" className="relative overflow-hidden bg-[#414957]">
      {/* The buildings fill the lower half of the image. On a wide screen the form stands in front
          of those on the right, and the height keeps the text clear of those on the left. */}
      <Image
        src={nightImage}
        alt={imageAlt}
        unoptimized
        className="absolute inset-x-0 bottom-0 h-[340px] w-full object-cover object-[60%_100%] [mask-image:linear-gradient(transparent,#000_40%)] desk:h-auto"
      />
      <div className="gutter relative grid items-start gap-x-12 gap-y-8 pt-14 pb-[210px] desk:min-h-[44vw] desk:grid-cols-[minmax(0,1fr)_480px] desk:pb-16">
        <div className="text-white">
          <h2 className="heading mb-4 text-[clamp(38px,3.7vw,60px)] leading-[1.02] text-balance">
            {title}
          </h2>
          <p className="max-w-[27em] text-[19px] leading-normal text-pretty">{text}</p>
        </div>
        <ConsultationForm copy={formCopy[locale]} />
      </div>
    </section>
  );
}

export default ClosingSection;
