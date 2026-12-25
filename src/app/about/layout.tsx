import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Sarvopaya | Creative Media, Technology & AI Company Ahmedabad",
  description:
    "Sarvopaya is a creative media, technology and AI company from Ahmedabad, India. One integrated team. Three disciplines. Complete digital solutions for ambitious brands.",
  alternates: {
    canonical: "https://www.sarvopaya.com/about",
    languages: {
      "en": "https://www.sarvopaya.com/about",
      "x-default": "https://www.sarvopaya.com/about",
    },
  },
  openGraph: {
    title: "About Sarvopaya | Creative Media, Technology & AI",
    description:
      "Built for brands that refuse to stand still. Sarvopaya combines creative media, technology and AI into one complete growth system.",
    url: "https://www.sarvopaya.com/about",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Sarvopaya | Creative Media, Technology & AI Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sarvopaya | Creative Media, Technology & AI",
    description:
      "Built for brands that refuse to stand still. Sarvopaya combines creative media, technology and AI into one complete growth system.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.sarvopaya.com/about#webpage",
  "url": "https://www.sarvopaya.com/about",
  "name": "About Sarvopaya | Creative Media, Technology & AI Company Ahmedabad",
  "isPartOf": { "@id": "https://www.sarvopaya.com/#website" },
  "about": { "@id": "https://www.sarvopaya.com/#organization" },
  "description": "Sarvopaya is a creative media, technology and AI company from Ahmedabad, India. One integrated team. Three disciplines. Complete digital solutions for ambitious brands.",
  "inLanguage": "en",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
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
