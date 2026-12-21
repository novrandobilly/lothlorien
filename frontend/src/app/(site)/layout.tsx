import type { Viewport } from "next";
import { baloo, nunito } from "@/constants/typography";

export const viewport: Viewport = {
  themeColor: "#B4E2D2",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`site ${baloo.variable} ${nunito.variable} bg-white font-text font-medium text-ink`}
    >
      {children}
    </div>
  );
}
