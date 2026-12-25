import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversion Rate Optimisation (CRO) Agency & Services | Sarvopaya",
  description:
    "CRO agency turning existing traffic into revenue. We identify funnel drop-offs, reduce checkout friction, and run A/B tests for D2C and ecommerce brands.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/Conversion-Rate-Optimisation",
  },
  openGraph: {
    title: "Conversion Rate Optimisation (CRO) Agency & Services | Sarvopaya",
    description:
      "Data-driven Conversion Rate Optimisation (CRO) for D2C brands, ecommerce, and scaling digital platforms. Fix leaky funnels and maximize revenue per visitor.",
    url: "https://www.sarvopaya.com/services/Conversion-Rate-Optimisation",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "CRO Agency & Services | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversion Rate Optimisation (CRO) Agency & Services | Sarvopaya",
    description:
      "Data-driven CRO for D2C brands, ecommerce, and scaling digital platforms. Fix leaky funnels and maximize revenue per visitor.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function ConversionRateOptimisationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
