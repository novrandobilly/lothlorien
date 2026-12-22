import type { Locale } from "@/lib/locale";
import { works, type aboutCopy } from "../constants";
import { WorkCard } from "./WorkCard";

interface WorksSectionProps {
  locale: Locale;
  copy: (typeof aboutCopy)["id"]["works"];
}

export function WorksSection({ locale, copy: { title, visit } }: WorksSectionProps) {
  return (
    <section className="gutter bg-white py-20">
      <h2 className="heading mb-9 text-[clamp(36px,4vw,54px)] leading-[1.02]">{title}</h2>
      <div className="grid gap-x-7 gap-y-11 sm:grid-cols-2">
        {works.map((work) => (
          <WorkCard key={work.name.id} locale={locale} work={work} visit={visit} />
        ))}
      </div>
    </section>
  );
}
