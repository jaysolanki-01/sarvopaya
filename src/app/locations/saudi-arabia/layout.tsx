import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Saudi Arabia | Sarvopaya",
  description:
    "Digital marketing and AI automation agency for Saudi businesses. Snapchat Ads, Arabic content, performance marketing and Vision 2030-aligned digital growth.",
  keywords: [
    "digital marketing agency Saudi Arabia",
    "AI automation KSA",
    "performance marketing Saudi Arabia",
    "Snapchat Ads Saudi Arabia",
    "digital marketing agency KSA",
    "marketing agency Saudi Arabia",
    "social media marketing KSA",
    "SEO agency Saudi Arabia",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/saudi-arabia",
    languages: {
      en: "https://www.sarvopaya.com/locations/saudi-arabia",
      "x-default": "https://www.sarvopaya.com/locations/saudi-arabia",
    },
  },
  openGraph: {
    title: "Digital Marketing Agency Saudi Arabia | Sarvopaya",
    description:
      "Digital marketing and AI automation agency for Saudi businesses. Snapchat Ads, Arabic content, performance marketing and Vision 2030-aligned digital growth.",
    url: "https://www.sarvopaya.com/locations/saudi-arabia",
    siteName: "Sarvopaya",
    locale: "en_SA",
    type: "website",
    images: [
      {
        url: "/locations/saudi-arabia/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency for Saudi Arabian Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Saudi Arabia | Sarvopaya",
    description:
      "Digital marketing and AI automation agency for Saudi businesses. Snapchat Ads, Arabic content, performance marketing and Vision 2030-aligned digital growth.",
    creator: "@sarvopaya",
    images: ["/locations/saudi-arabia/opengraph-image"],
  },
};

export default function SaudiArabiaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
