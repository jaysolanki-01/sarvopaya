import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions — Growth Challenges We Solve | Sarvopaya",
  description:
    "Pick the growth challenge that matches where you are: more leads, more sales, launching a new product, or better operations. Sarvopaya has a proven playbook for each.",
  alternates: {
    canonical: "https://www.sarvopaya.com/solutions",
  },
  openGraph: {
    type: "website",
    url: "https://www.sarvopaya.com/solutions",
    title: "Solutions — Growth Challenges We Solve | Sarvopaya",
    description:
      "More leads, more sales, product launches, and operations — Sarvopaya has a proven playbook for every growth challenge.",
    images: [{ url: "/images/homepage-og.webp", width: 1512, height: 756, alt: "Sarvopaya Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions — Growth Challenges We Solve | Sarvopaya",
    description: "More leads, more sales, product launches, and better ops. Pick your challenge.",
  },
  robots: { index: true, follow: true },
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
