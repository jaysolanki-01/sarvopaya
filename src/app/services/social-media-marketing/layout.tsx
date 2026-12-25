import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Media Marketing Agency India | Sarvopaya",
  description:
    "Social media marketing agency growing brands on Instagram, Facebook, LinkedIn, and YouTube. Content strategy, paid ads, and analytics that drive real results.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/social-media-marketing",
    languages: {
      "en": "https://www.sarvopaya.com/services/social-media-marketing",
      "x-default": "https://www.sarvopaya.com/services/social-media-marketing",
    },
  },
  openGraph: {
    title: "Social Media Marketing Agency | Sarvopaya",
    description:
      "Social media marketing agency growing brands on Instagram, Facebook, LinkedIn, and YouTube with content strategy, paid ads, and analytics that drive real results.",
    url: "https://www.sarvopaya.com/services/social-media-marketing",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Social Media Marketing Agency | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Marketing Agency | Sarvopaya",
    description:
      "Growing brands on Instagram, Facebook, LinkedIn, and YouTube with content strategy, paid ads, and analytics.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function SocialMediaMarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
