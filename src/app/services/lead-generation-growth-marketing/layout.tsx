import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lead Generation & Growth Marketing Services | Sarvopaya",
  description:
    "Full-funnel growth marketing across paid, organic and social. Social media marketing, SEO, D2C marketing and performance advertising — all under one roof at Sarvopaya.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/lead-generation-growth-marketing",
  },
  openGraph: {
    type: "website",
    url: "https://www.sarvopaya.com/services/lead-generation-growth-marketing",
    title: "Lead Generation & Growth Marketing Services | Sarvopaya",
    description:
      "More traffic, better leads, more sales. Full-funnel growth marketing from Sarvopaya — social media, SEO, D2C, and performance advertising.",
    images: [{ url: "/images/homepage-og.webp", width: 1512, height: 756, alt: "Sarvopaya Lead Generation & Growth Marketing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation & Growth Marketing | Sarvopaya",
    description: "Full-funnel growth marketing: social media, SEO, D2C and performance advertising.",
  },
  robots: { index: true, follow: true },
};

export default function LeadGenerationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
