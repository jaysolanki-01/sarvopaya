import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Digital Marketing Agency in Ahmedabad | Sarvopaya",
  description:
    "Sarvopaya is Ahmedabad's leading digital marketing agency. We help businesses grow with performance marketing, SEO, social media and AI-powered strategies.",
  keywords: [
    "best digital marketing agency in Ahmedabad",
    "digital marketing agency Ahmedabad",
    "top digital marketing company Ahmedabad",
    "digital marketing services Ahmedabad",
    "online marketing agency Ahmedabad",
    "performance marketing Ahmedabad",
    "SEO agency Ahmedabad",
    "social media marketing Ahmedabad",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/best-digital-marketing-agency-ahmedabad",
  },
  openGraph: {
    type: "website",
    title: "Best Digital Marketing Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's leading digital marketing agency. We help local businesses grow with performance marketing, SEO and AI-powered strategies.",
    url: "https://www.sarvopaya.com/best-digital-marketing-agency-ahmedabad",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "/best-digital-marketing-agency-ahmedabad/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Best Digital Marketing Agency in Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Digital Marketing Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's leading digital marketing agency. Performance marketing, SEO and AI-powered growth strategies.",
    creator: "@sarvopaya",
    images: ["/best-digital-marketing-agency-ahmedabad/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
