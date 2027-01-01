import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "AI Automation Agency UK | Digital Marketing | Sarvopaya",
  description:
    "AI automation and digital marketing agency for UK businesses. GDPR-compliant automation, performance marketing and SEO without London agency overhead.",
  keywords: [
    "AI automation agency UK",
    "digital marketing agency UK",
    "SEO agency UK",
    "marketing automation agency UK",
    "performance marketing UK",
    "growth marketing agency UK",
    "GDPR compliant automation UK",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/uk",
    languages: {
      en: "https://www.sarvopaya.com/locations/uk",
      "x-default": "https://www.sarvopaya.com/locations/uk",
    },
  },
  openGraph: {
    title: "AI Automation Agency UK | Digital Marketing | Sarvopaya",
    description:
      "AI automation and digital marketing agency for UK businesses. GDPR-compliant automation, performance marketing and SEO without London agency overhead.",
    url: "https://www.sarvopaya.com/locations/uk",
    siteName: "Sarvopaya",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/locations/uk/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AI Automation & Digital Marketing for UK Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Agency UK | Digital Marketing | Sarvopaya",
    description:
      "AI automation and digital marketing agency for UK businesses. GDPR-compliant automation, performance marketing and SEO without London agency overhead.",
    creator: "@sarvopaya",
    images: ["/locations/uk/opengraph-image"],
  },
};

export default function UKLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
