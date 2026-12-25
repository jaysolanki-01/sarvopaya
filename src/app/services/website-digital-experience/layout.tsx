import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Development & Digital Experience | Sarvopaya",
  description:
    "Website development, CRO, and landing page design for brands that want a site that converts. Next.js, React and Shopify. Fast, modern, and conversion-focused.",
  keywords: [
    "website development agency India",
    "conversion rate optimisation",
    "landing page design",
    "Next.js website development",
    "Shopify development",
    "CRO agency India",
    "website design and development",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/services/website-digital-experience",
    languages: {
      "en": "https://www.sarvopaya.com/services/website-digital-experience",
      "x-default": "https://www.sarvopaya.com/services/website-digital-experience",
    },
  },
  openGraph: {
    title: "Website Development & Digital Experience | Sarvopaya",
    description:
      "Fast, conversion-focused website development, CRO and landing pages. Built for brands that want a digital presence that drives revenue.",
    url: "https://www.sarvopaya.com/services/website-digital-experience",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Website Development & Digital Experience | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development & Digital Experience | Sarvopaya",
    description:
      "Fast, conversion-focused website development, CRO and landing pages. Built for brands that want a digital presence that drives revenue.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function WebsiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
