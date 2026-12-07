import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Agency in India | Answer Engine Optimisation | Sarvopaya",
  description:
    "India's leading AEO agency. We structure your content to appear in AI-generated answers, featured snippets, and People Also Ask — across Google, ChatGPT, Gemini, and Perplexity.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/aeo-agency-in-india",
  },
  openGraph: {
    type: "website",
    url: "https://www.sarvopaya.com/services/aeo-agency-in-india",
    title: "AEO Agency in India | Answer Engine Optimisation | Sarvopaya",
    description:
      "Structure your content to win AI-powered answers. AEO services from India's leading answer engine optimisation agency.",
    images: [{ url: "/images/seo-og.webp", width: 1512, height: 756, alt: "AEO Agency in India — Sarvopaya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AEO Agency in India | Sarvopaya",
    description: "Structure your content to win AI-powered answers. AEO services from India.",
    images: ["/images/seo-og.webp"],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function AeoAgencyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
