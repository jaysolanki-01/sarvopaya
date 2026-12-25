import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advertising Services for D2C & Consumer Brands | Sarvopaya",
  description:
    "Sharp creative and intelligent media buying across Meta, Google, YouTube, and TikTok. Performance advertising for D2C and ecommerce brands that drives action.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/advertising",
    languages: {
      "en": "https://www.sarvopaya.com/services/advertising",
      "x-default": "https://www.sarvopaya.com/services/advertising",
    },
  },
  openGraph: {
    title: "Advertising Services for D2C & Consumer Brands | Sarvopaya",
    description:
      "Advertising campaigns that combine creative, media buying and distribution across platforms where your audience actually spends their attention.",
    url: "https://www.sarvopaya.com/services/advertising",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Performance Advertising for D2C & Ecommerce | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Advertising Services for D2C & Consumer Brands | Sarvopaya",
    description:
      "Advertising campaigns that combine creative, media buying and distribution across platforms where your audience actually spends their attention.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function AdvertisingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
