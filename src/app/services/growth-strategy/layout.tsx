import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growth Strategy Consulting for Scaling Brands | Sarvopaya",
  description:
    "Growth strategy consulting designing 6-12 month revenue expansion models with unit economics optimization, channel sequencing, and experiment loops.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/growth-strategy",
  },
  openGraph: {
    title: "Growth Strategy Consulting for Scaling Brands | Sarvopaya",
    description:
      "A 6–12 month revenue roadmap built on unit economics, channel prioritisation, and experiment velocity. Built by operators who manage scale.",
    url: "https://www.sarvopaya.com/services/growth-strategy",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Growth Strategy Consulting | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Strategy Consulting for Scaling Brands | Sarvopaya",
    description:
      "A 6–12 month revenue roadmap built on unit economics, channel prioritisation, and experiment velocity. Built by operators who manage scale.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function GrowthStrategyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
