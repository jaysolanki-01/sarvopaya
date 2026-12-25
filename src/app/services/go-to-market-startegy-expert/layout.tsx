import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Go-To-Market (GTM) Strategy Experts | Sarvopaya",
  description:
    "GTM strategy experts for D2C brands and scaling businesses. First-principles ICP validation, positioning, pricing, and multi-channel launch execution.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/go-to-market-startegy-expert",
  },
  openGraph: {
    title: "Go-To-Market (GTM) Strategy Experts | Sarvopaya",
    description:
      "First-principles GTM strategy, ICP qualification, category positioning, and 90-day launch execution roadmaps that generate Day-1 pipeline.",
    url: "https://www.sarvopaya.com/services/go-to-market-startegy-expert",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "GTM Strategy Experts | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Go-To-Market (GTM) Strategy Experts | Sarvopaya",
    description:
      "First-principles GTM strategy, ICP qualification, category positioning, and 90-day launch execution roadmaps that generate Day-1 pipeline.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function GtmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
