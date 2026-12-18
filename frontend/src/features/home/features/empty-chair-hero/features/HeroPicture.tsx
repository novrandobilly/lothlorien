import { getImageProps } from "next/image";
import landscape from "@/assets/hero/envien-hero-empty-chair.png";
import phone from "@/assets/hero/envien-hero-empty-chair-phone.webp";

interface HeroPictureProps {
  alt: string;
}

/** Wide screens get the whole room, phones a closer crop of the chair and its table. */
export function HeroPicture({ alt }: HeroPictureProps) {
  const common = { alt, sizes: "100vw" };
  const { props: wide } = getImageProps({ ...common, src: landscape });
  const { props: tall } = getImageProps({ ...common, src: phone });

  return (
    <picture>
      <source
        media="(min-width: 40rem)"
        srcSet={wide.srcSet}
        sizes={wide.sizes}
        width={wide.width}
        height={wide.height}
      />
      <img
        {...tall}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-top sm:object-center wide:object-[60%_60%]"
      />
    </picture>
  );
}
