import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEO Agency in India | Answer Engine Optimisation | Sarvopaya",
  description:
    "India's leading AEO agency. We structure your content to appear in AI-generated answers, featured snippets, and People Also Ask — across Google, ChatGPT, Gemini, and Perplexity.",
  alternates: {
    canonical: "https://www.sarvopaya.com/services/aeo-agency-in-india",
  },
  openGraph: {
    type: "website",
    url: "https://www.sarvopaya.com/services/aeo-agency-in-india",
    title: "AEO Agency in India | Answer Engine Optimisation | Sarvopaya",
    description:
      "Structure your content to win AI-powered answers. AEO services from India's leading answer engine optimisation agency.",
    images: [{ url: "/images/seo-og.webp", width: 1512, height: 756, alt: "AEO Agency in India — Sarvopaya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AEO Agency in India | Sarvopaya",
    description: "Structure your content to win AI-powered answers. AEO services from India.",
    images: ["/images/seo-og.webp"],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function AeoAgencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-4 border-b border-white/5 bg-black/95 px-4 backdrop-blur sm:px-6 lg:px-8">
        <a href="/" aria-label="Sarvopaya home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/Logo_white.png" alt="Sarvopaya" className="h-7 w-auto" />
        </a>
        <div className="flex items-center gap-4">
          <a
            href="tel:+919265503415"
            className="hidden items-center gap-1.5 text-sm text-white/50 transition-colors hover:text-white sm:flex"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +91 92655 03415
          </a>
          <a
            href="#lead-form"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Get Free Audit
          </a>
        </div>
      </header>
      {children}
    </>
  );
}
