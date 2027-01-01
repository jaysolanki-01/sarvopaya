import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecommerce Digital Marketing Agency in Ahmedabad | Sarvopaya",
  description:
    "Sarvopaya is Ahmedabad's top ecommerce digital marketing agency. We drive online sales with Meta Ads, Google Shopping, SEO and conversion optimisation.",
  keywords: [
    "ecommerce digital marketing agency Ahmedabad",
    "ecommerce marketing agency Ahmedabad",
    "online store marketing Ahmedabad",
    "shopify marketing agency Ahmedabad",
    "google shopping ads Ahmedabad",
    "ecommerce SEO agency Ahmedabad",
    "ecommerce advertising Ahmedabad",
    "ecommerce growth agency Gujarat",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/ecommerce-digital-marketing-agency-ahmedabad",
  },
  openGraph: {
    type: "website",
    title: "Ecommerce Digital Marketing Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's top ecommerce digital marketing agency. We drive online sales with Meta Ads, Google Shopping, SEO and conversion optimisation.",
    url: "https://www.sarvopaya.com/ecommerce-digital-marketing-agency-ahmedabad",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "/ecommerce-digital-marketing-agency-ahmedabad/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Ecommerce Digital Marketing Agency in Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ecommerce Digital Marketing Agency in Ahmedabad | Sarvopaya",
    description:
      "Drive more online sales with Ahmedabad's top ecommerce marketing agency. Meta Ads, Google Shopping, SEO and conversion optimisation.",
    creator: "@sarvopaya",
    images: ["/ecommerce-digital-marketing-agency-ahmedabad/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
