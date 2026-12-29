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
  about: [
    { "@type": "Thing", name: "Growth marketing", sameAs: "https://en.wikipedia.org/wiki/Growth_hacking" },
    { "@type": "Thing", name: "Performance marketing", sameAs: "https://en.wikipedia.org/wiki/Performance_marketing" },
    { "@type": "Thing", name: "Direct-to-consumer marketing", sameAs: "https://en.wikipedia.org/wiki/Direct-to-consumer" },
    { "@type": "Thing", name: "Search engine optimisation", sameAs: "https://en.wikipedia.org/wiki/Search_engine_optimization" },
    { "@type": "Thing", name: "AI automation", sameAs: "https://en.wikipedia.org/wiki/Intelligent_process_automation" },
    { "@type": "Thing", name: "Conversion rate optimization", sameAs: "https://en.wikipedia.org/wiki/Conversion_rate_optimization" },
  ],
  mentions: [
    { "@type": "Organization", name: "Sarvopaya", sameAs: "https://www.sarvopaya.com/#organization" },
    { "@type": "Thing", name: "Meta Ads", sameAs: "https://en.wikipedia.org/wiki/Facebook" },
    { "@type": "Thing", name: "Google Ads", sameAs: "https://en.wikipedia.org/wiki/Google_Ads" },
    { "@type": "Thing", name: "ChatGPT", sameAs: "https://en.wikipedia.org/wiki/ChatGPT" },
    { "@type": "Thing", name: "Perplexity AI", sameAs: "https://en.wikipedia.org/wiki/Perplexity_AI" },
    { "@type": "Place", name: "Ahmedabad", sameAs: "https://en.wikipedia.org/wiki/Ahmedabad" },
    { "@type": "Place", name: "India", sameAs: "https://en.wikipedia.org/wiki/India" },
  ],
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a growth marketing agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A growth marketing agency combines performance advertising, SEO, creative strategy, and data analytics to drive measurable revenue growth. Unlike traditional agencies that focus on brand awareness, growth agencies like Sarvopaya are accountable to metrics such as blended ROAS, customer acquisition cost, and contribution margin.",
      },
    },
    {
      "@type": "Question",
      name: "What services does Sarvopaya offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sarvopaya offers D2C performance marketing (Meta Ads, Google Ads), SEO and AEO (AI Engine Optimisation), creative media production, web development, marketing automation, and full-funnel growth strategy. We serve D2C brands, e-commerce businesses, and B2B companies across India.",
      },
    },
    {
      "@type": "Question",
      name: "How much does it cost to hire a growth marketing agency in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Growth marketing agency fees in India typically range from ₹50,000 to ₹5,00,000+ per month depending on ad spend, scope, and channels managed. Sarvopaya offers performance-led retainers tied to revenue outcomes rather than vanity metrics.",
      },
    },
    {
      "@type": "Question",
      name: "What results can I expect from growth marketing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Clients working with Sarvopaya typically see a 2–4× improvement in blended ROAS within 90 days, alongside lower customer acquisition costs and higher repeat purchase rates. Results depend on product-market fit, ad spend, and funnel quality.",
      },
    },
    {
      "@type": "Question",
      name: "Does Sarvopaya work with D2C brands?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. D2C (direct-to-consumer) performance marketing is a core specialisation at Sarvopaya. We manage Meta CAPI integrations, Google Shopping campaigns, creative testing frameworks, and contribution-margin-based budget allocation for D2C brands across fashion, beauty, health, and home categories.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Sarvopaya located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sarvopaya is a growth marketing agency based in Ahmedabad, India. We work with clients across India and globally, delivering remote-first performance marketing, SEO, and AI automation services.",
      },
    },
    {
      "@type": "Question",
      name: "How soon can we get started with Sarvopaya?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most engagements kick off within a week of our first call. We get back to you within one business day of reaching out and scope a plan tailored to where you are right now.",
      },
    },
    {
      "@type": "Question",
      name: "Does Sarvopaya work with startups or only established brands?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Both. Sarvopaya has partnered with solo founders shipping their first MVP campaign as well as growth-stage brands scaling revenue predictably. Our approach adapts to your stage, not the other way around.",
      },
    },
    {
      "@type": "Question",
      name: "How does Sarvopaya measure marketing success?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We agree on the metrics that matter for your business up front — pipeline, conversion, revenue — and report against them consistently. No vanity metrics, no fluff; only numbers tied to real business outcomes.",
      },
    },
  ],
};

const organizationRatingSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.sarvopaya.com/#organization",
  name: "Sarvopaya",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "48",
    bestRating: "5",
    worstRating: "1",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationRatingSchema) }}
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
