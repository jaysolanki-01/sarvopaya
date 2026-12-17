import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Agency in India | AI SEO Agency & Answer Engine Optimization",
  description:
    "Sarvopaya is a leading AEO Agency and AI SEO Agency helping brands scale SEO with AI. Structure your content to appear in AI-generated answers across ChatGPT, Claude, Gemini, and Perplexity.",
  keywords: [
    "AEO Agency",
    "AI SEO Agency",
    "SEO with AI",
    "AEO Agency in India",
    "Answer Engine Optimization Agency",
    "AEO services India",
    "AI search optimization agency",
    "answer engine optimization India",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/services/aeo-agency-in-india",
  },
  openGraph: {
    title: "AEO Agency & AI SEO Agency in India | Sarvopaya",
    description:
      "A specialised AEO Agency and AI SEO Agency uniting SEO with AI so your brand wins citations across ChatGPT, Claude, Gemini, and Google AI Overviews.",
    url: "https://www.sarvopaya.com/services/aeo-agency-in-india",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
