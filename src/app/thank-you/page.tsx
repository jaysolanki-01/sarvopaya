import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You | Sarvopaya",
  description: "We've received your enquiry and will be in touch within 24 hours.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-[80dvh] flex-col items-center justify-center bg-black px-4 py-20 text-center">
      <div className="mx-auto max-w-lg">
        {/* Check icon */}
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 ring-1 ring-accent/30">
          <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          We&apos;ll be in touch soon.
        </h1>

        <p className="mt-4 text-base leading-7 text-white/60">
          Thanks for reaching out. Our team will review your enquiry and get back
          to you within <strong className="text-white">24 hours</strong>.
        </p>

        <p className="mt-2 text-sm text-white/40">
          In the meantime, feel free to explore our work or book a free strategy call.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/work"
            className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white"
          >
            See Our Work
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-accent px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Book a Strategy Call
          </Link>
        </div>
      </div>
    </main>
  );
}
