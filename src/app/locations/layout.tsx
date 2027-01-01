import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Countries We Serve | International Markets | Sarvopaya",
  description:
    "AI automation, performance marketing and digital growth for businesses in the USA, UK, UAE, Saudi Arabia, Australia, Canada and Singapore.",
  keywords: [
    "AI automation agency international",
    "digital marketing agency global",
    "AI automation agency USA",
    "digital marketing agency UAE",
    "AI automation agency UK",
    "growth marketing agency international",
    "Indian marketing agency global",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/locations",
    languages: {
      en: "https://www.sarvopaya.com/locations",
      "x-default": "https://www.sarvopaya.com/locations",
    },
  },
  openGraph: {
    title: "Countries We Serve | International Markets | Sarvopaya",
    description:
      "AI automation, performance marketing and digital growth for businesses in the USA, UK, UAE, Saudi Arabia, Australia, Canada and Singapore.",
    url: "https://www.sarvopaya.com/locations",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "International Digital Marketing & AI Automation | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Countries We Serve | International Markets | Sarvopaya",
    description:
      "AI automation, performance marketing and digital growth for businesses in the USA, UK, UAE, Saudi Arabia, Australia, Canada and Singapore.",
    creator: "@sarvopaya",
    images: ["/images/og-image.webp"],
  },
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
