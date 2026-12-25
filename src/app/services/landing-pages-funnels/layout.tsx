import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "High-Converting Landing Pages & Funnels Design | Sarvopaya",
  description:
    "Custom landing pages and funnels for Meta and Google Ads. Built for 100% message match, sub-second load, and conversion rates that maximize ROAS for D2C brands.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/landing-pages-funnels",
  },
  openGraph: {
    title: "High-Converting Landing Pages & Funnels Design | Sarvopaya",
    description:
      "Bespoke campaign landing pages, advertorials, multi-step lead funnels, and post-purchase upsells engineered to multiply ad ROAS and conversion rates.",
    url: "https://www.sarvopaya.com/services/landing-pages-funnels",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "High-Converting Landing Pages & Funnels | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "High-Converting Landing Pages & Funnels Design | Sarvopaya",
    description:
      "Bespoke campaign landing pages, advertorials, multi-step lead funnels, and post-purchase upsells engineered to multiply ad ROAS and conversion rates.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function LandingPagesFunnelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
