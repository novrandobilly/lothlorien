import type { GuideSection } from "../../../constants";

interface ContentsNavProps {
  title: string;
  sections: GuideSection[];
}

export function ContentsNav({ title, sections }: ContentsNavProps) {
  return (
    <nav aria-label={title}>
      <h2 className="heading pb-1 text-[19px]">{title}</h2>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="block py-1.5 text-[15px] leading-[1.35] font-bold hover:text-[#A3431A]"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
