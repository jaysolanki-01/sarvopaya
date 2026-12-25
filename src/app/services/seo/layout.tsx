import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Services | Search Visibility Agency | Sarvopaya",
  description:
    "SEO, AEO, and GEO services that improve visibility across Google and AI Search. Technical SEO, content strategy, and topical authority by Sarvopaya.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/seo",
    languages: {
      "en": "https://www.sarvopaya.com/services/seo",
      "x-default": "https://www.sarvopaya.com/services/seo",
    },
  },
  openGraph: {
    title: "SEO Services | Search Visibility Agency | Sarvopaya",
    description:
      "SEO, AEO, and GEO services that improve your visibility across Google, AI Search, and every modern discovery surface.",
    url: "https://www.sarvopaya.com/services/seo",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/seo-og.webp",
        width: 1512,
        height: 756,
        alt: "Be Found. Be Understood. Be Chosen. — SEO, AEO & GEO by Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services | Search Visibility Agency | Sarvopaya",
    description:
      "SEO, AEO, and GEO services that improve your visibility across Google, AI Search, and every modern discovery surface.",
    images: ["https://www.sarvopaya.com/images/seo-og.webp"],
  },
};

export default function SeoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
