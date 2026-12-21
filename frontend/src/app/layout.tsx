import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import {
  GA_MEASUREMENT_ID,
  siteMetadata,
  siteStructuredData,
  siteViewport,
} from "@/constants/metadata";

export const viewport: Viewport = siteViewport;
export const metadata: Metadata = siteMetadata;

// Shared with the webinar page, so it carries no fonts or colors. Those live in (site)/layout.tsx.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteStructuredData),
          }}
        />
        {children}
        {GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
      </body>
    </html>
  );
}
