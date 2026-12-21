import { ToolIcon } from "./ToolIcon";

const SEPARATOR = " + ";

interface GuideNameProps {
  /** "Claude + Gmail", or a "[placeholder]" while the topic is still open. */
  name: string;
  iconSize: number;
  className?: string;
}

/** The one way a guide name is written: Claude icon, Claude, +, tool icon, tool. */
export function GuideName({ name, iconSize, className = "gap-x-2.5 gap-y-2" }: GuideNameProps) {
  const [first, tool] = name.split(SEPARATOR);

  return (
    <span className={`inline-flex flex-wrap items-center ${className}`}>
      <ToolIcon tool="Claude" size={iconSize} />
      {first}
      {tool && (
        <>
          <span>+</span>
          {/* Wraps as one unit, so the icon never ends up on another line than its name. */}
          <span className="inline-flex items-center gap-[inherit]">
            <ToolIcon tool={tool} size={iconSize} />
            {tool}
          </span>
        </>
      )}
    </span>
  );
}
