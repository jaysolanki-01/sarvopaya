import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: {
    absolute: "D2C Marketing Agency | Get 10X Blended ROAS | Sarvopaya",
  },
  description:
    "D2C marketing agency in India. Full-funnel performance marketing, server-side tracking, creative testing & customer retention for D2C brands.",
  keywords: [
    "D2C marketing agency",
    "D2C marketing agency India",
    "performance marketing for D2C brands",
    "D2C performance marketing",
    "direct to consumer marketing strategy",
    "customer retention for D2C brands",
    "D2C ecommerce marketing",
    "Meta Ads for D2C",
    "Google Ads for ecommerce",
    "server-side tracking CAPI",
    "CAC and ROAS optimization",
    "D2C unit economics",
    "ecommerce growth agency",
  ],
  authors: [{ name: "Jay Solanki", url: "https://www.sarvopaya.com/about" }],
  creator: "Sarvopaya",
  publisher: "Sarvopaya",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/d2c-marketing",
    languages: {
      "x-default": "https://www.sarvopaya.com/services/d2c-marketing",
      "en-IN": "https://www.sarvopaya.com/services/d2c-marketing",
      "en-US": "https://www.sarvopaya.com/en-us/services/d2c-marketing",
      "en-GB": "https://www.sarvopaya.com/en-gb/services/d2c-marketing",
      "en-AE": "https://www.sarvopaya.com/en-ae/services/d2c-marketing",
      "hi": "https://www.sarvopaya.com/hi/services/d2c-marketing",
      "de": "https://www.sarvopaya.com/de/services/d2c-marketing",
      "nl": "https://www.sarvopaya.com/nl/services/d2c-marketing",
      "fr": "https://www.sarvopaya.com/fr/services/d2c-marketing",
      "pt": "https://www.sarvopaya.com/pt/services/d2c-marketing",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Sarvopaya",
    title: "D2C Marketing Agency | Get 10X Blended ROAS | Sarvopaya",
    description:
      "Full-funnel D2C marketing agency in India. Server-side tracking, creative testing, media buying, customer retention and measurable net revenue.",
    url: "https://www.sarvopaya.com/services/d2c-marketing",
    images: [
      {
        url: "https://www.sarvopaya.com/images/d2c-marketing-og.webp",
        width: 1512,
        height: 756,
        alt: "D2C Marketing Built Around Business Outcomes | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "D2C Marketing Agency | Get 10X Blended ROAS | Sarvopaya",
    description:
      "Full-funnel D2C marketing agency in India. Server-side tracking, creative testing, media buying, customer retention and measurable net revenue.",
    images: ["https://www.sarvopaya.com/images/d2c-marketing-og.webp"],
    creator: "@sarvopaya",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Marketing & Advertising",
};

export default function PMLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
