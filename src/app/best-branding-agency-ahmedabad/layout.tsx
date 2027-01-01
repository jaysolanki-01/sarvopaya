import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Branding Agency in Ahmedabad | Sarvopaya",
  description:
    "Sarvopaya is Ahmedabad's leading branding agency. We build brand identities, visual systems and creative campaigns that make your business impossible to ignore.",
  keywords: [
    "best branding agency in Ahmedabad",
    "branding agency Ahmedabad",
    "top brand identity agency Ahmedabad",
    "logo design agency Ahmedabad",
    "brand strategy Ahmedabad",
    "creative agency Ahmedabad",
    "visual identity design Ahmedabad",
    "brand design company Gujarat",
  ],
  alternates: {
    canonical: "https://www.sarvopaya.com/best-branding-agency-ahmedabad",
  },
  openGraph: {
    type: "website",
    title: "Best Branding Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's leading branding agency. We build brand identities, visual systems and creative campaigns that make your business impossible to ignore.",
    url: "https://www.sarvopaya.com/best-branding-agency-ahmedabad",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "/best-branding-agency-ahmedabad/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sarvopaya — Best Branding Agency in Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Branding Agency in Ahmedabad | Sarvopaya",
    description:
      "Sarvopaya is Ahmedabad's leading branding agency. Brand identities, visual systems and creative campaigns for ambitious businesses.",
    creator: "@sarvopaya",
    images: ["/best-branding-agency-ahmedabad/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
