import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "AI Automation Agency USA | Growth Marketing | Sarvopaya",
  description:
    "AI automation and growth marketing agency for US businesses. Enterprise-quality AI workflows, performance marketing and SEO at competitive India pricing.",
  keywords: [
    "AI automation agency USA",
    "marketing automation agency USA",
    "digital marketing agency USA",
    "AI automation agency United States",
    "growth marketing agency USA",
    "performance marketing agency USA",
    "Indian marketing agency USA",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations/usa",
    languages: {
      en: "https://www.sarvopaya.com/locations/usa",
      "x-default": "https://www.sarvopaya.com/locations/usa",
    },
  },
  openGraph: {
    title: "AI Automation Agency USA | Growth Marketing | Sarvopaya",
    description:
      "AI automation and growth marketing agency for US businesses. Enterprise-quality AI workflows, performance marketing and SEO at competitive India pricing.",
    url: "https://www.sarvopaya.com/locations/usa",
    siteName: "Sarvopaya",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/locations/usa/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AI Automation & Growth Marketing for US Businesses | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Agency USA | Growth Marketing | Sarvopaya",
    description:
      "AI automation and growth marketing agency for US businesses. Enterprise-quality AI workflows, performance marketing and SEO at competitive India pricing.",
    creator: "@sarvopaya",
    images: ["/locations/usa/opengraph-image"],
  },
};

export default function USALayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
