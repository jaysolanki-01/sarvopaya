import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Digital Marketing Agency UAE | AI Automation Dubai | Sarvopaya",
  description:
    "Digital marketing and AI automation for UAE and Dubai businesses. MENA expertise, bilingual English-Arabic capability and performance marketing for the Gulf.",
  keywords: [
    "digital marketing agency UAE",
    "AI automation agency Dubai",
    "performance marketing UAE",
    "digital marketing agency Dubai",
    "marketing agency UAE",
    "social media marketing UAE",
    "SEO agency Dubai",
    "AI automation UAE",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/uae",
    languages: {
      en: "https://www.sarvopaya.com/locations/uae",
      "x-default": "https://www.sarvopaya.com/locations/uae",
    },
  },
  openGraph: {
    title: "Digital Marketing Agency UAE | AI Automation Dubai | Sarvopaya",
    description:
      "Digital marketing and AI automation for UAE and Dubai businesses. MENA expertise, bilingual English-Arabic capability and performance marketing for the Gulf.",
    url: "https://www.sarvopaya.com/locations/uae",
    siteName: "Sarvopaya",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/locations/uae/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Digital Marketing & AI Automation for UAE and Dubai Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency UAE | AI Automation Dubai | Sarvopaya",
    description:
      "Digital marketing and AI automation for UAE and Dubai businesses. MENA expertise, bilingual English-Arabic capability and performance marketing for the Gulf.",
    creator: "@sarvopaya",
    images: ["/locations/uae/opengraph-image"],
  },
};

export default function UAELayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
