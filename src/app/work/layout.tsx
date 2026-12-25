import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Work | Sarvopaya",
  description:
    "Real results from real campaigns. Browse Sarvopaya's portfolio of performance marketing, SEO, social media and growth consulting projects.",
  alternates: {
    canonical: "https://www.sarvopaya.com/work",
    languages: {
      "en": "https://www.sarvopaya.com/work",
      "x-default": "https://www.sarvopaya.com/work",
    },
  },
  openGraph: {
    title: "Our Work | Sarvopaya",
    description:
      "See how Sarvopaya drives measurable results across performance marketing, SEO, and growth strategy for brands across industries.",
    url: "https://www.sarvopaya.com/work",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Sarvopaya Portfolio | Real Results from Real Campaigns",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work | Sarvopaya",
    description:
      "See how Sarvopaya drives measurable results across performance marketing, SEO, and growth strategy for brands across industries.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.sarvopaya.com/work#webpage",
  "url": "https://www.sarvopaya.com/work",
  "name": "Our Work | Sarvopaya",
  "isPartOf": { "@id": "https://www.sarvopaya.com/#website" },
  "about": { "@id": "https://www.sarvopaya.com/#organization" },
  "description": "Real results from real campaigns. Browse Sarvopaya's portfolio of performance marketing, SEO, social media and growth consulting projects.",
  "inLanguage": "en",
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  );
}
