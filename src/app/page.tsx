import type { Metadata } from "next";
import AudienceMotion from "@/components/AudienceMotion";
import VideoShowcase from "@/components/VideoShowcase";
import TrustedBy from "@/components/TrustedBy";
import WhatWeDo from "@/components/WhatWeDo";
import WhoWeAre from "@/components/WhoWeAre";
import HowItWorks from "@/components/HowItWorks";
import RetentionRing from "@/components/RetentionRing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { InstagramFeed } from "@/components/InstagramFeed";
import MarketingMetrics from "@/components/MarketingMetrics";

export const metadata: Metadata = {
  title: "Sarvopaya | Digital Growth, Marketing & AI Automation Agency",
  description:
    "Sarvopaya is a digital growth partner helping businesses grow through performance marketing, SEO, website development, creative media, AI and automation.",
  alternates: {
    canonical: "https://www.sarvopaya.com/",
  },
  openGraph: {
    type: "website",
    title: "Sarvopaya | Digital Growth, Marketing & AI Automation Agency",
    description:
      "Sarvopaya is a digital growth partner helping businesses grow through performance marketing, SEO, website development, creative media, AI and automation.",
    url: "https://www.sarvopaya.com/",
    siteName: "Sarvopaya",
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Make the Audience Move. Creative Media · Technology · AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarvopaya | Digital Growth, Marketing & AI Automation Agency",
    description:
      "Sarvopaya is a digital growth partner helping businesses grow through performance marketing, SEO, website development, creative media, AI and automation.",
    images: ["/images/og-image.webp"],
  },
};

export default function Home() {
  return (
    <>
      <AudienceMotion mode="homepage" />
      <VideoShowcase />
      <TrustedBy />
      <WhatWeDo />
      <WhoWeAre />
      <RetentionRing />
      <MarketingMetrics />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <InstagramFeed limit={6} />
      <FinalCTA />
    </>
  );
}
