import type { Metadata, Viewport } from "next";

export const SITE_URL = "https://envienstudio.com";
export const SITE_NAME = "Envien Studio";
export const SITE_TITLE = "Envien Studio | We bring them back";
export const SITE_DESCRIPTION =
  "IT and AI for business growth. We help owners find the customers who quietly stopped buying, and win them back.";
// Share image of the academy and the case studies.
export const DEFAULT_OG_IMAGE = "https://envienstudio.com/og-hero.png";
// Share image of the homepage and the demo.
export const HOME_OG_IMAGE = "https://envienstudio.com/og-empty-chair.jpg";
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-5K6WQY6652";

export const siteViewport: Viewport = {
  themeColor: "#0c0a09",
  width: "device-width",
  initialScale: 1,
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      image: DEFAULT_OG_IMAGE,
      description: SITE_DESCRIPTION,
      founder: {
        "@type": "Person",
        name: "Novrando Billy",
        jobTitle: "Senior Frontend Engineer & UX Architect",
      },
      sameAs: [
        "https://github.com/jacktfz",
        "https://linkedin.com/in/novrandobilly",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};
