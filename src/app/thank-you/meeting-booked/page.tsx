"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import Link from "next/link";

function ThankYouContent() {
  const params = useSearchParams();
  const name     = params.get("name") ?? "";
  const date     = params.get("date") ?? "";
  const time     = params.get("time") ?? "";
  const tz       = params.get("tz") ?? "Asia/Kolkata";
  const bookingId   = params.get("booking_id") ?? "";
  const utmSource   = params.get("utm_source")   ?? "";
  const utmMedium   = params.get("utm_medium")   ?? "";
  const utmCampaign = params.get("utm_campaign") ?? "";
  const utmTerm     = params.get("utm_term")     ?? "";
  const utmContent  = params.get("utm_content")  ?? "";
  const gclid       = params.get("gclid")        ?? "";

  const dateLabel = date
    ? new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
      })
    : "";

  // Fire booking_success GTM event (once per confirmed booking)
  useEffect(() => {
    if (!bookingId) return;
    const fired = sessionStorage.getItem(`bs_${bookingId}`);
    if (fired) return;
    sessionStorage.setItem(`bs_${bookingId}`, "1");
    try {
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "conversion", { send_to: "AW-18621153647/xSPpCJiktMcdEO-Coa9F" });
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
        event: "booking_success",
        booking_id: bookingId,
        ...(utmSource   ? { utm_source:   utmSource }   : {}),
        ...(utmMedium   ? { utm_medium:   utmMedium }   : {}),
        ...(utmCampaign ? { utm_campaign: utmCampaign } : {}),
        ...(utmTerm     ? { utm_term:     utmTerm }     : {}),
        ...(utmContent  ? { utm_content:  utmContent }  : {}),
        ...(gclid       ? { gclid }                     : {}),
      });
    } catch {}
  }, [bookingId, utmSource, utmMedium, utmCampaign, utmTerm, utmContent, gclid]);

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 ring-2 ring-accent/20">
          <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Your meeting has been<br />
          <span className="text-accent">successfully booked!</span>
        </h1>

        {name && (
          <p className="mt-4 text-base text-white/60">
            Thank you, <strong className="text-white">{name}</strong>. We&apos;re looking forward to speaking with you.
          </p>
        )}

        {dateLabel && (
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 text-left space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-white/30">Meeting Details</p>
            <div className="space-y-2">
              <div className="flex justify-between gap-4">
                <span className="text-sm text-white/50">Date</span>
                <span className="text-sm font-semibold text-white text-right">{dateLabel}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-sm text-white/50">Time</span>
                <span className="text-sm font-semibold text-white">{time} · {tz}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-sm text-white/50">Duration</span>
                <span className="text-sm font-semibold text-white">30 minutes</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 rounded-xl border border-white/10 bg-white/3 p-4">
          <p className="text-sm text-white/50">
            A confirmation email with the meeting link has been sent to your inbox.
            Need to reschedule? Reply to that email and we&apos;ll help.
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
          >
            ← Back to Sarvopaya
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <ThankYouContent />
    </Suspense>
  );
}
