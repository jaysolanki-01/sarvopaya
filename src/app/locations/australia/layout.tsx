import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "AI Automation & Digital Marketing Agency Australia | Sarvopaya",
  description:
    "AI automation and digital marketing agency for Australian businesses. D2C e-commerce, performance marketing and AI workflows at AEST-compatible hours.",
  keywords: [
    "AI automation agency Australia",
    "digital marketing agency Australia",
    "performance marketing Australia",
    "growth marketing agency Australia",
    "e-commerce marketing Australia",
    "marketing automation Australia",
    "SEO agency Australia",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/australia",
    languages: {
      en: "https://www.sarvopaya.com/locations/australia",
      "x-default": "https://www.sarvopaya.com/locations/australia",
    },
  },
  openGraph: {
    title: "AI Automation & Digital Marketing Agency Australia | Sarvopaya",
    description:
      "AI automation and digital marketing agency for Australian businesses. D2C e-commerce, performance marketing and AI workflows at AEST-compatible hours.",
    url: "https://www.sarvopaya.com/locations/australia",
    siteName: "Sarvopaya",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/locations/australia/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AI Automation & Digital Marketing for Australian Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Digital Marketing Agency Australia | Sarvopaya",
    description:
      "AI automation and digital marketing agency for Australian businesses. D2C e-commerce, performance marketing and AI workflows at AEST-compatible hours.",
    creator: "@sarvopaya",
    images: ["/locations/australia/opengraph-image"],
  },
};

export default function AustraliaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
