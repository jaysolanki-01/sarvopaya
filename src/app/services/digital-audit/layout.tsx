import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comprehensive Digital Marketing & Growth Audit | Sarvopaya",
  description:
    "360° digital audit uncovering hidden revenue leaks across paid media, technical SEO, funnels, and automation. Delivered in 48-72 hours with a prioritized roadmap.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/digital-audit",
  },
  openGraph: {
    title: "Comprehensive Digital Marketing & Growth Audit | Sarvopaya",
    description:
      "A forensic 360° diagnostic of your paid ads, website CRO, technical SEO, and automation stack. Delivered in 48-72 hours with a prioritized action blueprint.",
    url: "https://www.sarvopaya.com/services/digital-audit",
    type: "website",
    siteName: "Sarvopaya",
    locale: "en_IN",
    images: [
      {
        url: "https://www.sarvopaya.com/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Digital Marketing & Growth Audit | Sarvopaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comprehensive Digital Marketing & Growth Audit | Sarvopaya",
    description:
      "A forensic 360° diagnostic of your paid ads, website CRO, technical SEO, and automation stack. Delivered in 48-72 hours with a prioritized action blueprint.",
    images: ["https://www.sarvopaya.com/images/og-image.webp"],
  },
};

export default function DigitalAuditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
