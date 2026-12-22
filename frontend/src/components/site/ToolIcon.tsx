import Image, { type StaticImageData } from "next/image";
import calendar from "@/assets/icons/calendar.svg";
import canva from "@/assets/icons/canva.svg";
import claude from "@/assets/icons/claude.svg";
import drive from "@/assets/icons/drive.svg";
import gmail from "@/assets/icons/gmail.svg";
import notion from "@/assets/icons/notion.svg";
import zoom from "@/assets/icons/zoom.svg";

const ICONS: Record<string, StaticImageData> = {
  Claude: claude,
  Gmail: gmail,
  Canva: canva,
  Notion: notion,
  Zoom: zoom,
  "Google Calendar": calendar,
  "Google Drive": drive,
};

interface ToolIconProps {
  tool: string;
  size: number;
}

/** Renders nothing for a tool without an icon, such as a spreadsheet. */
export function ToolIcon({ tool, size }: ToolIconProps) {
  const icon = ICONS[tool];
  if (!icon) return null;

  return (
    <Image
      src={icon}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="flex-none object-contain"
    />
  );
}
