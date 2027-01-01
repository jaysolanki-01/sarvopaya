import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best D2C Marketing Agency in Ahmedabad | Sarvopaya",
  description:
    "Sarvopaya is Ahmedabad's top D2C marketing agency. We help direct-to-consumer brands grow with Meta and Google ads, conversion funnels and retention strategies.",
  keywords: [
    "best D2C marketing agency in Ahmedabad",
    "D2C marketing agency Ahmedabad",
    "direct to consumer marketing Ahmedabad",
    "D2C brand agency Ahmedabad",
    "ecommerce marketing agency Ahmedabad",
    "meta ads agency Ahmedabad",
    "google ads for D2C Ahmedabad",
    "D2C growth agency Gujarat",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/best-d2c-marketing-agency-ahmedabad",
  },
  openGraph: {
    type: "website",
    title: "Best D2C Marketing Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's top D2C marketing agency. We help direct-to-consumer brands grow with Meta and Google ads, conversion funnels and retention strategies.",
    url: "https://www.sarvopaya.com/best-d2c-marketing-agency-ahmedabad",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "/best-d2c-marketing-agency-ahmedabad/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Best D2C Marketing Agency in Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best D2C Marketing Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's top D2C marketing agency. Meta and Google ads, conversion funnels and retention for direct-to-consumer brands.",
    creator: "@sarvopaya",
    images: ["/best-d2c-marketing-agency-ahmedabad/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
