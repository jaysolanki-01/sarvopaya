import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Development & High-Converting Digital Platforms | Sarvopaya",
  description:
    "Fast, custom websites on Next.js, React, and Shopify. Sub-second load speeds, mobile-first CRO architecture, and enterprise technical SEO for scaling brands.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/website-development",
    languages: {
      "en": "https://www.sarvopaya.com/services/website-development",
      "x-default": "https://www.sarvopaya.com/services/website-development",
    },
  },
  openGraph: {
    title: "Website Development & High-Converting Digital Platforms | Sarvopaya",
    description:
      "Custom Next.js & Shopify website development engineered for conversion, speed, and scalable growth. Sub-second load times and technical SEO built-in.",
    url: "https://www.sarvopaya.com/services/website-development",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Website Development & Digital Platforms | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development & High-Converting Digital Platforms | Sarvopaya",
    description:
      "Custom Next.js & Shopify website development engineered for conversion, speed, and scalable growth. Sub-second load times and technical SEO built-in.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function WebsiteDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
