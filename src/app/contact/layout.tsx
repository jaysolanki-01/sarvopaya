import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Sarvopaya | Book a Free Consultation",
  description:
    "Get in touch with Sarvopaya. Tell us your growth challenge and we will respond within one business day. Book a free 30-minute strategy call.",
  alternates: {
    canonical: "https://www.sarvopaya.com/contact",
    languages: {
      "en": "https://www.sarvopaya.com/contact",
      "x-default": "https://www.sarvopaya.com/contact",
    },
  },
  openGraph: {
    title: "Contact Sarvopaya | Book a Free Consultation",
    description:
      "Get in touch with Sarvopaya. Tell us where you are and where you want to be — we'll get back to you within one business day.",
    url: "https://www.sarvopaya.com/contact",
    siteName: "Sarvopaya",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Contact Sarvopaya | Book a Free Strategy Call",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Sarvopaya | Book a Free Consultation",
    description:
      "Get in touch with Sarvopaya. Tell us where you are and where you want to be — we'll get back to you within one business day.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.sarvopaya.com/contact#webpage",
  "url": "https://www.sarvopaya.com/contact",
  "name": "Contact Sarvopaya | Book a Free Consultation",
  "isPartOf": { "@id": "https://www.sarvopaya.com/#website" },
  "about": { "@id": "https://www.sarvopaya.com/#organization" },
  "description": "Get in touch with Sarvopaya. Tell us your growth challenge and we will respond within one business day. Book a free 30-minute strategy call.",
  "inLanguage": "en",
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  );
}
