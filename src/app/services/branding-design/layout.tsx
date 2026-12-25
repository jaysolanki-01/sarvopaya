import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Branding & Design Services | Sarvopaya",
  description:
    "Strategic brand identity for D2C and growth-stage companies. Visual systems, logo design, brand guidelines, and packaging that command premium positioning.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/branding-design",
  },
  openGraph: {
    title: "Branding & Design Services | Sarvopaya",
    description:
      "Strategic brand identity, visual systems, and design craft that build premium positioning for scaling brands. From logo to full brand architecture.",
    url: "https://www.sarvopaya.com/services/branding-design",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Branding & Design Services | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Branding & Design Services | Sarvopaya",
    description:
      "Strategic brand identity, visual systems, and design craft that build premium positioning for scaling brands.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function BrandingDesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
