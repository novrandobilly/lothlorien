import { ToolIcon } from "@/components/site/ToolIcon";
import type { GuideContent } from "../../../constants";

interface RequirementsProps {
  title: string;
  items: GuideContent["requirements"];
}

export function Requirements({ title, items }: RequirementsProps) {
  return (
    <div className="mb-9 rounded-3xl bg-mint px-5 pt-[22px] pb-5">
      <h2 className="heading mb-3 text-[22px]">{title}</h2>
      <ul className="grid gap-2.5 text-[17px] leading-[1.3] font-bold">
        {items.map(({ tool, label }) => (
          <li key={label} className="flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-2.5">
            {tool && <ToolIcon tool={tool} size={24} />}
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
