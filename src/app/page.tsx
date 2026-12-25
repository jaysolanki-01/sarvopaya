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

const pageTitle = "Sarvopaya | Growth Marketing Agency India";
const pageDesc =
  "Growth marketing agency in India. Sarvopaya drives measurable revenue through performance marketing, AI automation, SEO, creative media and web development.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDesc,
  alternates: {
    canonical: "https://www.sarvopaya.com/",
  },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDesc,
    url: "https://www.sarvopaya.com/",
    siteName: "Sarvopaya",
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Growth Marketing Agency India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDesc,
    images: ["/images/og-image.webp"],
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.sarvopaya.com/#webpage",
  url: "https://www.sarvopaya.com/",
  name: pageTitle,
  description: pageDesc,
  isPartOf: { "@id": "https://www.sarvopaya.com/#website" },
  about: { "@id": "https://www.sarvopaya.com/#organization" },
  inLanguage: "en",
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: "https://www.sarvopaya.com/images/og-image.webp",
    width: 1200,
    height: 630,
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".hero-headline", ".speakable-summary"],
  },
  potentialAction: {
    "@type": "ReadAction",
    target: "https://www.sarvopaya.com/",
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sarvopaya.com/" },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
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
