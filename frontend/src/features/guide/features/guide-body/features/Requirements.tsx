import { ToolIcon } from "@/components/site/ToolIcon";
import type { GuideContent } from "../../../constants";

interface RequirementsProps {
  title: string;
  items: GuideContent["requirements"];
}

export function Requirements({ title, items }: RequirementsProps) {
  return (
    <div className="mb-6 rounded-[20px] bg-mint px-4 pt-4 pb-4">
      <h2 className="heading mb-2.5 text-[19px]">{title}</h2>
      <ul className="grid gap-2 text-[15px] leading-[1.3] font-bold">
        {items.map(({ tool, label }) => (
          <li key={label} className="flex items-center gap-2 rounded-[14px] bg-white px-3 py-2">
            {tool && <ToolIcon tool={tool} size={16} />}
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
