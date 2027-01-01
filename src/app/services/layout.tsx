import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Growth Marketing Services India | Sarvopaya",
  description:
    "Performance advertising, SEO, AI automation, D2C marketing, website development and growth consulting. India's full-stack growth marketing agency.",
  keywords: [
    "growth marketing services India",
    "digital marketing services India",
    "performance advertising agency India",
    "SEO agency India",
    "AI automation services",
    "website development agency India",
    "D2C marketing agency",
    "growth consulting services",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/services",
    languages: {
      en: "https://www.sarvopaya.com/services",
      "x-default": "https://www.sarvopaya.com/services",
    },
  },
  openGraph: {
    title: "Growth Marketing Services India | Sarvopaya",
    description:
      "Performance advertising, SEO, AI automation, D2C marketing, website development and growth consulting. India's full-stack growth marketing agency.",
    url: "https://www.sarvopaya.com/services",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/services/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Growth Marketing Services | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Marketing Services India | Sarvopaya",
    description:
      "Performance advertising, SEO, AI automation, D2C marketing, website development and growth consulting. India's full-stack growth marketing agency.",
    creator: "@sarvopaya",
    images: ["/services/opengraph-image"],
  },
};

export default function ServicesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
