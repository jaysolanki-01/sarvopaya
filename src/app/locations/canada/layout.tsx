import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "AI Automation & Digital Marketing Agency Canada | Sarvopaya",
  description:
    "AI automation and digital marketing for Canadian businesses. SaaS growth, D2C e-commerce, bilingual French-English capability and performance marketing.",
  keywords: [
    "AI automation agency Canada",
    "digital marketing agency Canada",
    "performance marketing Canada",
    "growth marketing Canada",
    "SaaS marketing agency Canada",
    "marketing automation Canada",
    "digital marketing agency Toronto",
    "digital marketing agency Vancouver",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/canada",
    languages: {
      en: "https://www.sarvopaya.com/locations/canada",
      "x-default": "https://www.sarvopaya.com/locations/canada",
    },
  },
  openGraph: {
    title: "AI Automation & Digital Marketing Agency Canada | Sarvopaya",
    description:
      "AI automation and digital marketing for Canadian businesses. SaaS growth, D2C e-commerce, bilingual French-English capability and performance marketing.",
    url: "https://www.sarvopaya.com/locations/canada",
    siteName: "Sarvopaya",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/locations/canada/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AI Automation & Digital Marketing for Canadian Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Digital Marketing Agency Canada | Sarvopaya",
    description:
      "AI automation and digital marketing for Canadian businesses. SaaS growth, D2C e-commerce, bilingual French-English capability and performance marketing.",
    creator: "@sarvopaya",
    images: ["/locations/canada/opengraph-image"],
  },
};

export default function CanadaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
