import { PillLink } from "@/components/site/PillLink";
import { localePath, type Locale } from "@/lib/locale";
import type { aboutCopy } from "../constants";

interface StorySectionProps {
  locale: Locale;
  copy: (typeof aboutCopy)["id"]["story"];
}

export function StorySection({ locale, copy: { title, paragraphs, button } }: StorySectionProps) {
  return (
    <section className="gutter grid gap-x-16 gap-y-6 bg-white py-20 desk:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <h2 className="heading text-[clamp(36px,4vw,54px)] leading-[1.02]">{title}</h2>
      <div className="max-w-[38em] text-[19px] leading-[1.65]">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="mb-5 text-pretty">
            {paragraph.map((part) =>
              typeof part === "string" ? (
                part
              ) : (
                <a
                  key={part.href}
                  href={part.href}
                  target="_blank"
                  rel="noopener"
                  className="font-bold underline underline-offset-4 hover:text-[#A3431A]"
                >
                  {part.label}
                </a>
              ),
            )}
          </p>
        ))}
        <div className="mt-8">
          <PillLink href={localePath(locale, "/#konsultasi")} size="small">
            {button}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
