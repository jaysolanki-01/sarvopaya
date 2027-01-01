import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "AI Automation & Digital Marketing Agency Singapore | Sarvopaya",
  description:
    "AI automation and digital marketing for Singapore businesses. Fintech marketing, ASEAN digital strategy and AI workflow automation for ASEAN-facing brands.",
  keywords: [
    "AI automation agency Singapore",
    "digital marketing agency Singapore",
    "fintech marketing Singapore",
    "performance marketing Singapore",
    "ASEAN digital marketing",
    "marketing automation Singapore",
    "SEO agency Singapore",
    "growth marketing Singapore",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/singapore",
    languages: {
      en: "https://www.sarvopaya.com/locations/singapore",
      "x-default": "https://www.sarvopaya.com/locations/singapore",
    },
  },
  openGraph: {
    title: "AI Automation & Digital Marketing Agency Singapore | Sarvopaya",
    description:
      "AI automation and digital marketing for Singapore businesses. Fintech marketing, ASEAN digital strategy and AI workflow automation for ASEAN-facing brands.",
    url: "https://www.sarvopaya.com/locations/singapore",
    siteName: "Sarvopaya",
    locale: "en_SG",
    type: "website",
    images: [
      {
        url: "/locations/singapore/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AI Automation & Digital Marketing for Singapore Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation & Digital Marketing Agency Singapore | Sarvopaya",
    description:
      "AI automation and digital marketing for Singapore businesses. Fintech marketing, ASEAN digital strategy and AI workflow automation for ASEAN-facing brands.",
    creator: "@sarvopaya",
    images: ["/locations/singapore/opengraph-image"],
  },
};

export default function SingaporeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
