import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ongoing Growth Advisory & Fractional CMO Services | Sarvopaya",
  description:
    "Senior growth advisory and fractional CMO services for founders and marketing leaders. Weekly strategic reviews, course-correction, and team mentorship.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/ongoing-advisory",
  },
  openGraph: {
    title: "Ongoing Growth Advisory & Fractional CMO Services | Sarvopaya",
    description:
      "A senior growth strategist in your corner. Reviewing campaigns, course-correcting ad spend, preparing for fundraising, and accelerating decision velocity.",
    url: "https://www.sarvopaya.com/services/ongoing-advisory",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Ongoing Growth Advisory & Fractional CMO | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ongoing Growth Advisory & Fractional CMO Services | Sarvopaya",
    description:
      "A senior growth strategist in your corner. Reviewing campaigns, course-correcting ad spend, preparing for fundraising, and accelerating decision velocity.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function OngoingAdvisoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
