import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Agency in India | Answer Engine Optimization | Sarvopaya",
  description:
    "Sarvopaya is a leading AEO Agency in India. We structure your content to appear in AI-generated answers, featured snippets, and People Also Ask across Google, ChatGPT, Gemini, and Perplexity.",
  keywords: [
    "AEO Agency",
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
    title: "AEO Agency in India | Sarvopaya",
    description:
      "India's AEO Agency that structures your content to win AI-generated answers on Google, ChatGPT, Gemini, and Perplexity.",
    url: "https://www.sarvopaya.com/services/aeo-agency-in-india",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
