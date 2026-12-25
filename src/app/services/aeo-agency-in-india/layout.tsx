import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Agency in India | AEO Services & AI SEO Agency",
  description:
    "India's leading AEO agency combining SEO with AI so your brand is cited in ChatGPT, Claude, Gemini, and Google AI Overviews. AEO and AI Search optimisation.",
  keywords: [
    "AEO Agency",
    "AEO Agency in India",
    "AEO Services",
    "AI SEO",
    "AI SEO Services",
    "SEO with AI",
    "AI SEO Agency",
    "Answer Engine Optimization",
    "answer engine optimization India",
    "AI search optimization",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/services/aeo-agency-in-india",
  },
  openGraph: {
    title: "AEO Agency in India | AEO Services & AI SEO | Sarvopaya",
    description:
      "India's specialist AEO Agency offering full-stack AEO Services and AI SEO Services. We unite SEO with AI so your brand wins citations across ChatGPT, Gemini, and Google AI Overviews.",
    url: "https://www.sarvopaya.com/services/aeo-agency-in-india",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "AEO Agency in India | AI SEO & Answer Engine Optimization | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AEO Agency in India | AEO Services & AI SEO | Sarvopaya",
    description:
      "India's specialist AEO Agency combining SEO with AI to get your brand cited in ChatGPT, Gemini, and Google AI Overviews.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
