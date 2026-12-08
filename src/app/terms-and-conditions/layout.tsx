import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Sarvopaya",
  description:
    "Read Sarvopaya's Terms & Conditions governing the use of our website, digital marketing, AI automation, and consulting services. Applicable to all users and clients worldwide.",
  alternates: {
    canonical: "https://www.sarvopaya.com/terms-and-conditions",
    languages: {
      en: "https://www.sarvopaya.com/terms-and-conditions",
      "x-default": "https://www.sarvopaya.com/terms-and-conditions",
    },
  },
  openGraph: {
    title: "Terms & Conditions | Sarvopaya",
    description:
      "Terms & Conditions governing the use of Sarvopaya's website and services, including digital marketing, AI automation, and consulting.",
    url: "https://www.sarvopaya.com/terms-and-conditions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Sarvopaya",
    description:
      "Terms & Conditions governing the use of Sarvopaya's website and services.",
  },
};

export default function TermsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
