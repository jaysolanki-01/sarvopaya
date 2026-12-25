import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation Agency | AI Workflow & n8n Automation | Sarvopaya",
  description:
    "AI automation agency building n8n, Make, and custom LLM workflows to automate marketing, operations, support, and lead generation for businesses worldwide.",
  keywords: [
    "AI automation agency",
    "AI automation services",
    "n8n automation agency",
    "n8n automation services",
    "marketing automation agency",
    "business process automation",
    "AI workflow automation",
    "AI automation company India",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/services/ai-automation",
    languages: {
      "en": "https://www.sarvopaya.com/services/ai-automation",
      "x-default": "https://www.sarvopaya.com/services/ai-automation",
    },
  },
  openGraph: {
    title: "AI Automation Agency | AI Workflow & n8n Automation | Sarvopaya",
    description:
      "Build AI-powered automation that removes manual work from marketing, sales, operations and support. Sarvopaya designs and deploys custom AI workflows for businesses of all sizes.",
    url: "https://www.sarvopaya.com/services/ai-automation",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "AI Automation Agency | n8n & LLM Workflows | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Agency | AI Workflow & n8n Automation | Sarvopaya",
    description:
      "Build AI-powered automation that removes manual work from marketing, sales, operations and support.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function AIAutomationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
