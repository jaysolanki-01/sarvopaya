import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Agency in India | AEO Services & AI SEO Agency",
  description:
    "Sarvopaya is India's leading AEO Agency delivering end-to-end AEO Services and AI SEO Services. We combine SEO with AI to get your brand cited in ChatGPT, Claude, Gemini, and Google AI Overviews.",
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
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
