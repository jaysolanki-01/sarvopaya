"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import dynamic from "next/dynamic";
import { validateWorkEmail } from "@/lib/workEmail";

const BookingCalendar = dynamic(() => import("@/components/booking/BookingCalendar"), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// ─── Data ────────────────────────────────────────────────────────────────────

const clientLogos = [
  { src: "/images/clients/urban-money.webp", alt: "Urban Money" },
  { src: "/images/clients/luniva.webp", alt: "Luniva" },
  { src: "/images/clients/kareliya.webp", alt: "Kareliya" },
  { src: "/images/clients/shreedhar-spacecraft.webp", alt: "Shreedhar Spacecraft" },
  { src: "/images/clients/hkt-consultancy.webp", alt: "HKT Consultancy" },
  { src: "/images/clients/capital-flux.webp", alt: "Capital Flux" },
  { src: "/images/clients/jp-consultancy.webp", alt: "JP Consultancy" },
  { src: "/images/clients/fair-print-solutions.webp", alt: "Fair Print Solutions" },
  { src: "/images/clients/kaleen-baba.webp", alt: "Kaleen Baba" },
  { src: "/images/clients/sander-dickkopp.webp", alt: "Sander Dickkopp" },
  { src: "/images/clients/raj-tandoor.webp", alt: "Raj Tandoor" },
  { src: "/images/clients/thea.webp", alt: "Thea" },
  { src: "/images/clients/shreedhar-sales.webp", alt: "Shreedhar Sales" },
];

const aeoServices = [
  {
    no: "01",
    title: "AEO Content Audit",
    desc: "We analyse your existing content to identify every answer opportunity your pages are missing: featured snippets, People Also Ask, AI Overviews, and voice search.",
    outcome: "On average, our audit uncovers 40–80 answer opportunities competitors are already winning.",
  },
  {
    no: "02",
    title: "Question-Based Content Strategy",
    desc: "We map every question your audience asks across the buyer journey and build a content architecture that answers them before your competitors do.",
    outcome: "Clients see 2–3× more PAA and AI Overview appearances within 90 days.",
  },
  {
    no: "03",
    title: "Content Structuring & Formatting",
    desc: "We reformat and restructure your existing content with direct answers, clear headings, concise paragraphs, and logical hierarchy that answer engines can use.",
    outcome: "Properly formatted content is 5× more likely to be selected as a featured snippet.",
  },
  {
    no: "04",
    title: "FAQ Architecture",
    desc: "We develop comprehensive FAQ pages and in-page FAQ sections with FAQPage schema markup that increase your chances of appearing in rich search features.",
    outcome: "FAQPage schema can double your click-through rate from rich result appearances.",
  },
  {
    no: "05",
    title: "Schema Markup Implementation",
    desc: "We implement FAQPage, HowTo, QAPage, and Speakable schema so search engines and AI systems can identify, extract, and surface your answers directly.",
    outcome: "Clients with full schema coverage see 30–50% more rich results within 60 days.",
  },
  {
    no: "06",
    title: "AI Search Visibility",
    desc: "As a dedicated AI SEO Agency, we pair SEO with AI signals (entity clarity, topical authority, structured answers) so your brand is referenced by ChatGPT, Claude, Gemini, and Perplexity.",
    outcome: "Brands with strong AEO foundations are 3× more likely to appear in AI-generated answers.",
  },
];

const whyNow = [
  {
    stat: "60%",
    label: "Zero-click searches",
    detail: "Of Google searches end without a click. AEO is how you still win those searches.",
    source: "Semrush, 2024",
  },
  {
    stat: "1B+",
    label: "AI search users",
    detail: "People now actively use AI-powered tools to answer questions before visiting any website.",
    source: "Google, 2024",
  },
  {
    stat: "40%",
    label: "Voice search growth",
    detail: "Voice and conversational searches demand direct, well-structured answers, not keyword-stuffed pages.",
    source: "eMarketer, 2024",
  },
  {
    stat: "3×",
    label: "Faster trust",
    detail: "Brands that appear in AI-generated answers build credibility faster than those relying only on ranked links.",
    source: "Edelman, 2024",
  },
];

const process = [
  { step: "01", title: "Discovery Call", desc: "We understand your business, audience, and what questions they're asking at every stage of the buying journey." },
  { step: "02", title: "AEO Audit", desc: "We audit your current content for answer opportunities, missing FAQ coverage, and schema gaps against your top competitors." },
  { step: "03", title: "Content Map", desc: "We build a prioritised content map of every high-value question to target, with intent classification and format recommendations." },
  { step: "04", title: "Implementation", desc: "We create, restructure, or optimise content with direct answers, correct formatting, and schema markup across your site." },
  { step: "05", title: "Measure & Refine", desc: "We track featured snippet capture, AI appearance signals, and organic performance, refining the strategy each month." },
];

const faqData = [
  {
    q: "What is AEO?",
    a: "Answer Engine Optimization (AEO) is the practice of structuring content to satisfy answer-oriented search queries. As search engines and AI systems increasingly surface direct answers through featured snippets, People Also Ask, AI Overviews, and voice responses. Content that is clearly structured and intent-matched is more likely to be used.",
  },
  {
    q: "How is AEO different from SEO?",
    a: "SEO primarily focuses on improving rankings in traditional search results pages. AEO focuses on structuring content to satisfy direct questions and appear in answer-based search features. An experienced AEO Agency integrates SEO with AI so traditional rankings and answer-engine citations strengthen one another.",
  },
  {
    q: "Can AEO help my brand appear in ChatGPT or Google AI Overviews?",
    a: "AEO best practices, including clear entity information, question-based content, structured answers, and topical authority, are the same foundations that make a brand more legible to generative AI systems. No agency can guarantee AI citations, but strong AEO creates the right conditions.",
  },
  {
    q: "Can an AEO agency outside the US help my US brand?",
    a: "Yes. AEO is about content structure, schema markup, and question-mapping, not geography. The same content signals that make a page rank in AI-generated answers work identically in the US, UK, and globally. We've structured content cited in US-based AI tools including ChatGPT and Google AI Overviews for clients across North America and Europe.",
  },
  {
    q: "How long does AEO take to show results?",
    a: "Structured content and schema changes can produce featured snippet improvements in 4–8 weeks. Broader AEO results, including topical authority and AI visibility improvements, develop over 3 to 6 months. AEO compounds: the more answer coverage you build, the stronger your position becomes.",
  },
  {
    q: "Does Sarvopaya handle both AEO and SEO?",
    a: "Yes. As both an AEO Agency and an AI SEO Agency, we build integrated search visibility systems combining technical SEO with AI, AEO (answer engine optimization), and GEO (generative engine optimization) under one strategy.",
  },
];

// ─── Whitepaper Modal ─────────────────────────────────────────────────────────

function WhitepaperModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: "Whitepaper - AI Recommendation Gap",
          note: form.company ? `Company: ${form.company}` : "",
        }),
      });
      if (!res.ok) throw new Error();
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "conversion", { send_to: "AW-18621153647/xSPpCJiktMcdEO-Coa9F" });
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "whitepaper_download" });
      setStatus("success");
      setTimeout(() => {
        window.open("/whitepaper-ai-recommendation-gap.html", "_blank");
        onClose();
      }, 1800);
    } catch {
      setStatus("error");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-black/40 hover:border-black/20 hover:text-black transition-colors"
          aria-label="Close"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-6"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Opening your report…</h3>
            <p className="text-sm text-black/50">The whitepaper is opening in a new tab.</p>
          </motion.div>
        ) : (
          <>
            <div className="mb-6 pr-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 px-3 py-1 text-xs font-bold text-accent uppercase tracking-wider mb-3">
                Free Research Report
              </span>
              <h2 className="text-2xl font-bold text-black leading-tight">Get the Full Report</h2>
              <p className="mt-1 text-sm text-black/50">20-page PDF · Instant access · No spam</p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
                className="w-full rounded-xl border border-black/10 bg-neutral-50 px-4 py-[14px] text-sm text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <input
                type="email"
                placeholder="Work email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
                className="w-full rounded-xl border border-black/10 bg-neutral-50 px-4 py-[14px] text-sm text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <input
                type="text"
                placeholder="Company name (optional)"
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                className="w-full rounded-xl border border-black/10 bg-neutral-50 px-4 py-[14px] text-sm text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-1 w-full rounded-full bg-accent px-6 py-4 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {status === "loading" ? "Sending…" : "Get the Report →"}
              </button>
            </form>
            {status === "error" && (
              <p className="mt-3 text-xs text-red-500">Something went wrong. Please try again.</p>
            )}
            <p className="mt-4 text-center text-[11px] text-black/30">
              By downloading, you agree to receive occasional research updates from Sarvopaya.
            </p>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── Whitepaper Section ───────────────────────────────────────────────────────

function WhitepaperSection() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="w-full bg-black py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20 items-center">

            {/* Book cover mockup */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <div className="absolute -right-3 -bottom-3 w-full h-full rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }} />
                <div className="absolute -right-1.5 -bottom-1.5 w-full h-full rounded-2xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }} />
                <div
                  className="relative overflow-hidden rounded-2xl shadow-2xl"
                  style={{ width: "260px", aspectRatio: "1/1.414", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <div className="absolute inset-0 bg-[#080808]" />
                  <div className="absolute right-0 top-0 bottom-0 w-[5px] bg-accent" />
                  <div
                    className="absolute inset-0"
                    style={{ background: "radial-gradient(ellipse 60% 50% at 20% 85%, rgba(237,40,48,0.14) 0%, transparent 60%)" }}
                  />
                  <div className="relative z-10 h-full flex flex-col p-7">
                    <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", marginBottom: "auto" }}>
                      <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.18)" }}>Sarvopaya</span>
                      <span className="text-[9px] font-bold tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.14)" }}>2026</span>
                    </div>
                    <div className="mt-auto">
                      <div className="text-[9px] font-bold tracking-widest uppercase mb-3" style={{ color: "rgba(237,40,48,0.65)" }}>
                        Research Report
                      </div>
                      <h3 className="font-bold text-white leading-tight tracking-tight" style={{ fontSize: "1.3rem" }}>
                        The AI<br />Recommendation<br />Gap
                      </h3>
                      <p className="mt-3 leading-relaxed" style={{ fontSize: "10.5px", color: "rgba(255,255,255,0.28)" }}>
                        How brands become invisible to the world&apos;s fastest-growing discovery channel
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={item}>
                <SectionLabel dark>Free Research Report</SectionLabel>
              </motion.div>
              <motion.h2
                variants={item}
                className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
              >
                The AI Recommendation Gap:
                <br />
                <span className="text-accent">What it&apos;s costing you.</span>
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-base leading-7 text-white/60">
                AI tools — ChatGPT, Gemini, Perplexity — now recommend specific brands for every category query. This 20-page research report explains why most brands are absent from those recommendations, and what a proven framework for closing the gap looks like.
              </motion.p>
              <motion.div variants={item} className="mt-6 flex flex-col gap-3">
                {[
                  "Why 9 in 10 brands are absent from AI-generated recommendations",
                  "The 5 factors that determine which brands AI systems choose to cite",
                  "A 6-step AEO framework with actions for CEOs, CMOs, CTOs & D2C Founders",
                ].map((insight) => (
                  <div key={insight} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 flex items-center justify-center rounded-full bg-accent/15 text-[10px] font-bold text-accent">↗</span>
                    <span className="text-sm leading-6 text-white/65">{insight}</span>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={item} className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { v: "20+", l: "Pages" },
                  { v: "Free", l: "No cost" },
                  { v: "2026", l: "Research" },
                ].map((s) => (
                  <div key={s.v} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                    <p className="text-lg font-bold text-accent">{s.v}</p>
                    <p className="mt-0.5 text-[10px] leading-4 text-white/35">{s.l}</p>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative inline-flex">
                  {/* Pulsing ring */}
                  <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-20 pointer-events-none" />
                  <motion.button
                    type="button"
                    onClick={() => setShowModal(true)}
                    whileHover={{ scale: 1.06, boxShadow: "0 0 36px rgba(237,40,48,0.55)" }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 380, damping: 18 }}
                    className="relative inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-bold text-white overflow-hidden"
                    style={{ boxShadow: "0 0 22px rgba(237,40,48,0.35)" }}
                  >
                    {/* Shimmer sweep */}
                    <motion.span
                      className="absolute inset-0 pointer-events-none"
                      animate={{ x: ["-110%", "210%"] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
                      style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)" }}
                    />
                    {/* Bouncing download icon */}
                    <motion.span
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                      className="flex items-center"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 15V3m0 12-4-4m4 4 4-4"/><path d="M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17"/>
                      </svg>
                    </motion.span>
                    Download Free Report
                  </motion.button>
                </div>
                <p className="text-xs text-white/25 sm:pl-2">PDF · Free · Instant access</p>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      <AnimatePresence>
        {showModal && <WhitepaperModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </>
  );
}

// ─── Reviews data ────────────────────────────────────────────────────────────

const reviews = [
  {
    name: "Christopher Gun",
    role: "Head of Marketing, SaaS Platform",
    initials: "CG",
    image: "https://i.pravatar.cc/80?img=11",
    headline: "Incredible AI search results",
    text: "Sarvopaya completely transformed how our brand appears in AI search. Within 60 days, we were showing up in Google AI Overviews for queries our competitors owned for years. The ROI has been remarkable.",
  },
  {
    name: "Cristiano Andres",
    role: "CEO, B2B Technology",
    initials: "CA",
    image: "https://i.pravatar.cc/80?img=15",
    headline: "Eye-opening AEO audit",
    text: "Their AEO audit was eye-opening. We had no idea how many answer opportunities we were leaving on the table. The team at Sarvopaya is thorough, strategic, and delivers real results.",
  },
  {
    name: "James Nolan",
    role: "Director of Digital, Enterprise Brand",
    initials: "JN",
    image: "https://i.pravatar.cc/80?img=68",
    headline: "Amazing Work!",
    text: "We partnered with Sarvopaya for our AEO strategy and the results exceeded every expectation. Our content now appears in ChatGPT answers, Google AI Overviews, and voice search results. The team's depth of knowledge in answer engine optimization is unmatched — they don't just advise, they implement and deliver.",
  },
  {
    name: "Robart Senior",
    role: "Founder, E-commerce Brand",
    initials: "RS",
    image: "https://i.pravatar.cc/80?img=52",
    headline: "Measurable results fast",
    text: "The structured content approach Sarvopaya brought to our website made a measurable difference. Featured snippets, PAA appearances, and AI citations all improved within 90 days.",
  },
  {
    name: "Rock Philphod",
    role: "VP Marketing, Healthcare Tech",
    initials: "RP",
    image: "https://i.pravatar.cc/80?img=57",
    headline: "Best search investment",
    text: "Best investment we made in search this year. Sarvopaya understands AEO at a level that most agencies don't even know exists. Our brand authority in AI search is at an all-time high.",
  },
];

// ─── Components ───────────────────────────────────────────────────────────────

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${
        dark ? "border-white/10 text-white/60" : "border-black/10 text-black/60"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-black/10 last:border-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-base font-semibold text-black">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={open ? "text-accent" : "text-black"}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-7 text-black/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewsSection() {
  const [active, setActive] = useState(2);
  const [expanded, setExpanded] = useState(false);

  const navigate = (dir: 1 | -1) => {
    setActive((a) => (a + dir + reviews.length) % reviews.length);
    setExpanded(false);
  };

  const review = reviews[active];

  return (
    <section
      className="relative w-full overflow-hidden py-20 sm:py-24"
      style={{ background: "linear-gradient(160deg, #000000 0%, #0d0a1e 50%, #000000 100%)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 50% 40% at 50% 70%, rgba(237,40,48,0.06) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.div variants={item}>
            <SectionLabel dark>Client Reviews</SectionLabel>
          </motion.div>
          <motion.h2
            variants={item}
            className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Trusted by brands
            <br />
            <span className="text-accent">across the globe.</span>
          </motion.h2>
        </motion.div>

        {/* Stacked card area */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative mx-auto max-w-2xl pt-8"
        >
          {/* Ghost cards that peek above the main card */}
          <div
            aria-hidden="true"
            className="absolute inset-x-8 bottom-0 top-2 rounded-3xl border border-white/[0.04] bg-white/[0.012]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-4 bottom-0 top-4 z-[1] rounded-3xl border border-white/[0.06] bg-white/[0.02]"
          />

          {/* Main review card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative z-10 rounded-3xl border border-white/10 bg-[#0d0d1a] p-8 shadow-2xl sm:p-10"
            >
              {/* Profile row */}
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={review.image}
                    alt={review.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-white/10"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; (e.currentTarget.nextElementSibling as HTMLElement | null)?.removeAttribute("hidden"); }}
                  />
                  <div
                    hidden
                    className="absolute inset-0 flex items-center justify-center rounded-full text-sm font-bold text-white shadow-lg"
                    style={{ background: "linear-gradient(135deg, #ed2830 0%, #7f1d1d 100%)" }}
                  >
                    {review.initials}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold uppercase tracking-wider text-white">
                    {review.name}
                  </p>
                  <p className="truncate text-xs text-white/40">{review.role}</p>
                </div>
                <div className="shrink-0">
                  <StarRating />
                </div>
              </div>

              {/* Headline */}
              <h3 className="mb-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                {review.headline}
              </h3>

              {/* Review text */}
              <p className="text-sm leading-7 text-white/60">
                {expanded || review.text.length <= 180
                  ? review.text
                  : `${review.text.slice(0, 180)}…`}
              </p>

              {review.text.length > 180 && (
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  className="mt-3 text-xs font-semibold text-accent hover:underline"
                >
                  {expanded ? "Show less" : "Read More →"}
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="mt-10 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Previous review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-colors hover:border-accent/40 hover:text-accent"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => { setActive(i); setExpanded(false); }}
                  aria-label={`Go to review ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? "h-2 w-6 bg-accent" : "h-2 w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="Next review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-colors hover:border-accent/40 hover:text-accent"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Reviewer avatar row */}
          <div className="flex items-center gap-3">
            {reviews.map((r, i) => (
              <button
                key={r.name}
                type="button"
                onClick={() => { setActive(i); setExpanded(false); }}
                title={r.name}
                className={`relative h-10 w-10 overflow-hidden rounded-full transition-all duration-300 ${
                  i === active
                    ? "scale-110 ring-2 ring-accent ring-offset-2 ring-offset-black"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={r.image}
                  alt={r.name}
                  className="h-full w-full object-cover"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; (e.currentTarget.nextElementSibling as HTMLElement | null)?.removeAttribute("hidden"); }}
                />
                <div
                  hidden
                  className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #ed2830 0%, #7f1d1d 100%)" }}
                >
                  {r.initials}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Mobile Sticky CTA ────────────────────────────────────────────────────────

function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-50 md:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="border-t border-white/10 bg-black/95 px-4 py-3 backdrop-blur-sm safe-bottom">
        <a
          href="#lead-form"
          className="block w-full rounded-full bg-accent px-6 py-3.5 text-center text-sm font-bold text-white"
        >
          Get in Touch →
        </a>
      </div>
    </div>
  );
}

// ─── Lead Form ────────────────────────────────────────────────────────────────

function LeadForm({
  dark = false,
  popup = false,
  onClose,
}: {
  dark?: boolean;
  popup?: boolean;
  onClose?: () => void;
}) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");

    let hasError = false;
    if (!form.name.trim()) {
      setNameError("Please enter your name.");
      hasError = true;
    } else {
      setNameError("");
    }

    const emailCheck = validateWorkEmail(form.email);
    if (!emailCheck.valid) {
      setEmailError(emailCheck.error ?? "Please enter a valid work email address.");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (!form.phone.trim()) {
      setPhoneError("Please enter your phone number.");
      hasError = true;
    } else {
      setPhoneError("");
    }

    if (hasError) return;
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: "AEO Landing Page",
          note: popup ? "Submitted via AEO entry popup" : undefined,
          requireWorkEmail: true,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (res.status === 400 && data.error) {
          setEmailError(data.error);
          setStatus("idle");
          return;
        }
        throw new Error(data.error || "Request failed");
      }
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "conversion", {
        send_to: "AW-18621153647/xSPpCJiktMcdEO-Coa9F",
      });
      onClose?.();
      router.push("/thank-you");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const inputBaseCls = dark
    ? "bg-white/[0.08] text-white placeholder:text-white/40"
    : "bg-neutral-50 text-black placeholder:text-black/30";

  const getInputCls = (hasErr = false) =>
    `w-full rounded-xl px-5 py-[18px] text-sm border transition-colors focus:outline-none ${inputBaseCls} ${
      hasErr
        ? "border-red-500 ring-1 ring-red-500/50 focus:border-red-500 focus:ring-red-500/60"
        : dark
          ? "border-white/10 focus:border-accent focus:ring-1 focus:ring-accent/50"
          : "border-black/10 focus:ring-2 focus:ring-accent/50"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`relative rounded-2xl p-8 sm:p-10 ${
        popup
          ? "border border-white/12 bg-[#0d0d0d] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          : dark
            ? "border border-white/10 bg-white/5 backdrop-blur-sm"
            : "border border-black/10 bg-white shadow-sm"
      }`}
    >
      {popup && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/45 transition-colors hover:border-white/25 hover:text-white"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}

      <p className={`mb-6 pr-8 text-xs font-bold uppercase tracking-widest ${dark ? "text-white/50" : "text-black/40"}`}>
        Get Your Free AEO Audit
      </p>
      <div className="flex flex-col gap-4">
        <div>
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => {
              setForm((f) => ({ ...f, name: e.target.value }));
              if (nameError) setNameError("");
            }}
            aria-invalid={Boolean(nameError)}
            required
            className={getInputCls(Boolean(nameError))}
          />
          {nameError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-400">
              {nameError}
            </p>
          )}
        </div>
        <div>
          <input
            type="email"
            placeholder="Work email"
            value={form.email}
            onChange={(e) => {
              const val = e.target.value;
              setForm((f) => ({ ...f, email: val }));
              if (emailError) setEmailError("");
            }}
            onBlur={() => {
              if (form.email.trim()) {
                const check = validateWorkEmail(form.email);
                setEmailError(check.valid ? "" : check.error ?? "");
              }
            }}
            aria-invalid={Boolean(emailError)}
            required
            className={getInputCls(Boolean(emailError))}
          />
          {emailError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-400">
              {emailError}
            </p>
          )}
        </div>
        <div>
          <input
            type="tel"
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => {
              setForm((f) => ({ ...f, phone: e.target.value }));
              if (phoneError) setPhoneError("");
            }}
            aria-invalid={Boolean(phoneError)}
            required
            className={getInputCls(Boolean(phoneError))}
          />
          {phoneError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-400">
              {phoneError}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-accent px-6 py-4 sm:py-5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status === "loading" ? "Sending…" : "Get in Touch →"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-3 text-xs text-red-400">{submitError || "Something went wrong. Please try again."}</p>
      )}
      <p className={`mt-4 text-center text-[11px] ${dark ? "text-white/35" : "text-black/30"}`}>
        No spam · Response within 24 hours
      </p>
    </form>
  );
}

// ─── Entry Popup Modal ────────────────────────────────────────────────────────

function AeoAuditPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 9000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="aeo-audit-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            key="aeo-audit-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="w-full max-w-md"
          >
            <LeadForm dark popup onClose={() => setOpen(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Rotating AI Platform Word ────────────────────────────────────────────────

const AI_PLATFORMS = ["ChatGPT", "Claude", "Gemini"] as const;

function RotatingAiWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % AI_PLATFORMS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="inline-flex items-baseline overflow-hidden align-baseline font-heading font-bold leading-[1.1] text-accent">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={AI_PLATFORMS[index]}
          initial={{ opacity: 0, y: "55%" }}
          animate={{ opacity: 1, y: "0%" }}
          exit={{ opacity: 0, y: "-55%" }}
          transition={{ duration: 0.36, ease: EASE }}
          className="inline-block font-heading font-bold"
        >
          {AI_PLATFORMS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AeoAgencyInIndiaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <AeoAuditPopup />
      {/* Schema — Service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AEO Agency & AI SEO Agency — Answer Engine Optimization",
            provider: { "@type": "Organization", "@id": "https://www.sarvopaya.com/#organization" },
            description:
              "A specialised AEO Agency and AI SEO Agency delivering SEO with AI for global brands. We structure your content to appear in AI-generated answers, featured snippets, and People Also Ask across Google, ChatGPT, Claude, Gemini, and Perplexity.",
            areaServed: "Worldwide",
            serviceType: "Answer Engine Optimization & AI SEO",
          }),
        }}
      />
      {/* Schema — FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqData.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-black pt-16 pb-14 sm:pt-20 sm:pb-16 lg:min-h-[calc(100dvh-4rem)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-0 select-none font-bold uppercase leading-none text-transparent sm:text-[180px] lg:text-[260px]"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.03)", fontSize: "clamp(100px,20vw,260px)" }}
        >
          AEO
        </span>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">

            {/* Left column: text + AI mockup */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-8 lg:flex-1"
            >
              <div>
                <motion.div variants={item}>
                  <SectionLabel dark>AEO Agency in India</SectionLabel>
                </motion.div>
                <motion.h1
                  variants={item}
                  className="mt-6 font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.1rem] xl:text-[2.5rem]"
                >
                  #1 AEO Agency<br className="hidden xl:inline" />{" "}
                  Helping Brands Get Discovered<br className="hidden xl:inline" />{" "}
                  <span className="whitespace-nowrap">on <RotatingAiWord /></span>
                </motion.h1>
                <motion.p
                  variants={item}
                  className="mt-6 text-base leading-7 text-white/60 sm:text-lg"
                >
                  Search has changed. 60% of queries now end without a click, answered directly by
                  Google AI Overviews, ChatGPT, Claude, Gemini, and Perplexity. As a specialised AEO Agency
                  and AI SEO Agency, we combine SEO with AI so your brand is the answer on every platform, every time.
                </motion.p>
              </div>

              {/* AI search result visual */}
              <motion.div variants={item} className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(237,40,48,0.08)]">
                <Image
                  src="/ai-search-result.webp"
                  alt="ChatGPT recommending Sarvopaya as the best AEO agency for B2B companies"
                  width={1456}
                  height={816}
                  className="w-full h-auto"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Right column: form */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
              id="lead-form"
              className="w-full lg:w-[540px] lg:shrink-0"
            >
              <LeadForm dark />
              {/* Stat pills */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { value: "60%", label: "Searches end without a click" },
                  { value: "3×", label: "More AI Overview appearances" },
                  { value: "90d", label: "Average time to measurable results" },
                ].map((s) => (
                  <div key={s.value} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                    <p className="text-xl font-bold text-accent">{s.value}</p>
                    <p className="mt-1 text-[10px] leading-4 text-white/40">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Client Logos ─────────────────────────────────────────────────────── */}
      <section className="w-full bg-neutral-50 py-10 sm:py-14 border-y border-black/10 overflow-hidden">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-bold uppercase tracking-widest text-black/30 mb-10"
        >
          Brands That Trust Sarvopaya
        </motion.p>
        <div
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            maskImage: "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex items-center w-max"
            style={{ gap: "5rem" }}
          >
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="flex flex-shrink-0 items-center justify-center opacity-45 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={220}
                  height={90}
                  className="h-[72px] w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Stats Strip ──────────────────────────────────────────────────────── */}
      <section className="w-full bg-white py-10 sm:py-14 border-b border-black/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { stat: "~59%", label: "of Google searches end with zero clicks", source: "SparkToro + Datos, 2024" },
              { stat: "1B+", label: "monthly users now reach Google AI Overviews", source: "Google, October 2024" },
              { stat: "300M+", label: "weekly active ChatGPT users ask product questions", source: "OpenAI, 2025" },
            ].map((s, i) => (
              <motion.div
                key={s.stat}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                className="rounded-2xl border border-black/10 bg-neutral-50 p-8 text-center"
              >
                <span className="font-heading text-5xl font-bold text-accent">{s.stat}</span>
                <p className="mt-3 text-sm font-semibold text-black leading-snug">{s.label}</p>
                <p className="mt-2 text-[11px] text-black/30">Source: {s.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why AEO Now ──────────────────────────────────────────────────────── */}
      <section className="w-full bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel>Why AEO, Why Now</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="mt-6 text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl lg:text-5xl"
            >
              Search isn't about ranking anymore.
              <br />
              <span className="text-accent">It's about being the answer.</span>
            </motion.h2>
            <motion.p variants={item} className="mt-4 text-base leading-7 text-black/60">
              The way people get information has fundamentally shifted. AI search tools don&apos;t serve ten blue links —
              they give a single, direct answer. Partnering with an AEO Agency and AI SEO Agency to power your SEO with AI ensures your brand becomes that trusted answer.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={container}
            className="grid grid-cols-2 gap-5 sm:grid-cols-4"
          >
            {whyNow.map((w) => (
              <motion.div
                key={w.stat}
                variants={item}
                className="rounded-2xl border border-black/10 bg-neutral-50 p-6 flex flex-col"
              >
                <span className="font-heading text-4xl font-bold text-accent">{w.stat}</span>
                <span className="mt-1 text-sm font-bold text-black">{w.label}</span>
                <p className="mt-2 text-xs leading-5 text-black/50">{w.detail}</p>
                <p className="mt-3 text-[10px] text-black/30">Source: {w.source}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Mid CTA ──────────────────────────────────────────────────────────── */}
      <section className="w-full bg-accent py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-lg font-bold text-white sm:text-xl">
                Is your content structured to win AI-powered answers?
              </p>
              <p className="mt-1 text-sm text-white/80">
                Most brands aren't yet. We'll show you exactly what's missing, free.
              </p>
            </div>
            <a
              href="#lead-form"
              className="shrink-0 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-accent transition-transform duration-200 hover:scale-105"
            >
              Get Your Free AEO Audit →
            </a>
          </div>
        </div>
      </section>

      {/* ── Our AEO Services ─────────────────────────────────────────────────── */}
      <section className="w-full bg-black py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel dark>What We Do</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
            >
              AEO Agency services that turn content
              <br />
              into <span className="text-accent">AI-ready answers.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={container}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {aeoServices.map((svc) => (
              <motion.div
                key={svc.no}
                variants={item}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:border-accent/30 hover:bg-accent/10"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-3 select-none font-heading text-[3.5rem] font-bold leading-none tabular-nums text-white/25 transition-colors duration-300 group-hover:text-accent/55"
                >
                  {svc.no}
                </span>
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-accent">{svc.no}</span>
                <h3 className="mt-3 text-base font-bold text-white">{svc.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/50">{svc.desc}</p>
                <p className="mt-4 border-t border-white/10 pt-4 text-xs font-semibold leading-5 text-accent/80">{svc.outcome}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SEO = AEO ────────────────────────────────────────────────────────── */}
      <section className="w-full bg-black py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-center text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            The best SEO{" "}
            <span className="text-accent">=</span>{" "}
            The best AEO
          </motion.h2>
          <p className="mt-4 text-center text-sm text-white/50 sm:text-base">
            Modern SEO with AI bridges traditional search rankings and answer-engine visibility.
          </p>
        </div>
      </section>

      {/* ── What AEO Wins ────────────────────────────────────────────────────── */}
      <section className="w-full bg-neutral-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={item}>
                <SectionLabel>What AEO Wins</SectionLabel>
              </motion.div>
              <motion.h2
                variants={item}
                className="mt-6 text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl"
              >
                Where your answers
                <br />
                <span className="text-accent">actually appear.</span>
              </motion.h2>
              <motion.p variants={item} className="mt-4 text-base leading-7 text-black/60">
                Working with an AEO Agency isn&apos;t about a single tactic. It&apos;s how you scale SEO with AI
                to appear across every surface where your audience searches for answers, before they ever visit a website.
              </motion.p>
              <motion.div variants={item} className="mt-8 flex flex-col gap-3">
                {[
                  { surface: "Google Featured Snippets", detail: "Position 0 answer boxes that appear above all organic results." },
                  { surface: "People Also Ask", detail: "Expandable Q&A boxes that follow the user's search journey." },
                  { surface: "Google AI Overviews", detail: "AI-generated summaries at the top of Google Search." },
                  { surface: "ChatGPT & Perplexity", detail: "AI assistants that cite sources when answering user questions." },
                  { surface: "Google Gemini", detail: "Google's AI assistant integrated across Search and Android." },
                  { surface: "Voice Search", detail: "Conversational search results on Google Assistant and Siri." },
                ].map((s) => (
                  <div key={s.surface} className="flex items-start gap-4 rounded-xl border border-black/10 bg-white px-5 py-4">
                    <span className="mt-0.5 h-5 w-5 shrink-0 flex items-center justify-center rounded bg-accent text-[10px] font-bold text-white">↗</span>
                    <div>
                      <p className="text-sm font-bold text-black">{s.surface}</p>
                      <p className="mt-0.5 text-xs leading-5 text-black/50">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Visual: AEO vs No AEO */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex flex-col gap-5"
            >
              <div className="rounded-3xl border border-black/10 bg-white p-7">
                <p className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-5">Without AEO</p>
                <div className="flex flex-col gap-3">
                  {[
                    "Content exists but doesn't appear in AI answers",
                    "Competitors win featured snippets on your topics",
                    "Zero-click searches give traffic to others",
                    "AI tools recommend competitors by name",
                    "Voice search users never hear your brand",
                  ].map((p) => (
                    <div key={p} className="flex items-start gap-3 text-sm text-black/50">
                      <span className="mt-1 h-4 w-4 shrink-0 flex items-center justify-center rounded-full bg-black/10 text-[10px] text-black/40">✕</span>
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-black bg-black p-7">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-5">With Sarvopaya AEO</p>
                <div className="flex flex-col gap-3">
                  {[
                    "Your brand appears in AI-generated answers",
                    "You own featured snippets in your category",
                    "Zero-click searches still build brand authority",
                    "ChatGPT and Gemini cite your content",
                    "Voice search reads your answers to users",
                  ].map((p) => (
                    <div key={p} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="mt-1 h-4 w-4 shrink-0 flex items-center justify-center rounded-full bg-accent text-[10px] text-white">✓</span>
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Process ──────────────────────────────────────────────────────── */}
      <section className="w-full bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel>How We Work</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="mt-6 text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl"
            >
              From audit to answer:
              <br />
              <span className="text-accent">a clear 5-step process.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={container}
            className="grid grid-cols-1 gap-4 sm:grid-cols-5"
          >
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                variants={item}
                className="relative flex flex-col rounded-2xl border border-black/10 bg-neutral-50 p-6"
              >
                {i < process.length - 1 && (
                  <span className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 text-black/20 sm:block" aria-hidden="true">→</span>
                )}
                <span className="font-heading text-xs font-bold text-accent">{p.step}</span>
                <h3 className="mt-2 text-sm font-bold text-black">{p.title}</h3>
                <p className="mt-2 text-xs leading-5 text-black/50">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Sarvopaya ────────────────────────────────────────────────────── */}
      <section className="w-full bg-black py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel dark>Why Sarvopaya</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
            >
              An AEO Agency in India that
              <br />
              <span className="text-accent">builds, not just advises.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={container}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[
              { title: "Global Search Intelligence", desc: "We understand how audiences across markets search: the question formats, conversational patterns, and intent behind queries in every major search engine and AI platform." },
              { title: "Integrated SEO + AEO + GEO", desc: "AEO without search foundations is wasted effort. As a full-stack AI SEO Agency, we align technical SEO with AI workflows so every discipline strengthens the others." },
              { title: "Implementation-Led", desc: "We don't just audit and advise. We write, restructure, and implement the content changes ourselves, with measurable outcomes." },
              { title: "Schema Expertise", desc: "Deep technical expertise in FAQPage, HowTo, QAPage, and Speakable schema: the markup that tells answer engines what to extract." },
              { title: "AI Search Native", desc: "We've been tracking AI search behaviour since it emerged. Our AEO strategies are built for the search environment of now, not 2019." },
              { title: "Transparent Reporting", desc: "Monthly reports show featured snippet capture, People Also Ask wins, and AI search visibility signals, not just keyword rankings." },
            ].map((card) => (
              <motion.div
                key={card.title}
                variants={item}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:border-accent/30 hover:bg-accent/10"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent block mb-4" />
                <h3 className="text-base font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/50">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SEO Results ──────────────────────────────────────────────────────── */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel>Proven Results</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="mt-4 font-heading text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-5xl"
            >
              Real SEO outcomes.<br />
              <span className="text-accent">Real businesses.</span>
            </motion.h2>
            <motion.p
              variants={item}
              className="mx-auto mt-4 max-w-2xl text-base leading-7 text-black/55 sm:text-lg"
            >
              Every number below comes from a real client engagement. No projections, no estimates.
            </motion.p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {/* Case 1 — Video Conferencing SaaS */}
            <motion.div
              variants={item}
              className="flex flex-col rounded-2xl border border-black/[0.07] bg-white shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-between px-6 py-8">
                <div>
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90">SEO</span>
                  <p className="mt-3 text-sm font-medium text-white/70">SaaS</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-5xl font-black text-white leading-none">584K</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/70">Impressions in 12 mo.</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-heading text-xl font-bold text-black leading-snug">Open-Source Video Conferencing</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/55 flex-1">
                  Built organic authority from near zero with a TOFU–MOFU–BOFU content plan, on-page fixes, and a full technical SEO overhaul.
                </p>
                <div className="mt-4 rounded-xl px-4 py-3 bg-[#f0fdf4]">
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-green-600">Result</p>
                  <p className="text-sm font-semibold text-black/75">31.1K clicks, 584K impressions, and 150+ quality leads per month in 12 months.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[{ label: "Clicks", value: "31.1K" }, { label: "Impressions", value: "584K" }, { label: "Leads / Month", value: "150+" }].map((m) => (
                    <div key={m.label} className="rounded-lg border border-black/[0.07] bg-black/[0.02] px-3 py-2 text-center">
                      <p className="text-sm font-black tabular-nums text-black">{m.value}</p>
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-black/40 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["On-page SEO", "Technical SEO", "Content Strategy"].map((tag) => (
                    <span key={tag} className="rounded-full border border-black/10 px-2.5 py-0.5 text-[10px] font-medium text-black/50">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Case 2 — White-Label SaaS */}
            <motion.div
              variants={item}
              className="flex flex-col rounded-2xl border border-black/[0.07] bg-white shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-between px-6 py-8">
                <div>
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90">SEO</span>
                  <p className="mt-3 text-sm font-medium text-white/70">SaaS</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-5xl font-black text-white leading-none">10</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/70">Blogs on Page 1</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-heading text-xl font-bold text-black leading-snug">White-Label SaaS Platform</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/55 flex-1">
                  Full SEO audit, on-page optimization, competitor research, and a structured content plan, all from scratch with no existing SEO foundation.
                </p>
                <div className="mt-4 rounded-xl px-4 py-3 bg-[#f0fdf4]">
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-green-600">Result</p>
                  <p className="text-sm font-semibold text-black/75">10 blog posts now rank on page 1 of Google, driving consistent high-quality leads.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[{ label: "Page 1 Rankings", value: "10" }, { label: "Impressions", value: "84.1K" }].map((m) => (
                    <div key={m.label} className="rounded-lg border border-black/[0.07] bg-black/[0.02] px-3 py-2 text-center">
                      <p className="text-sm font-black tabular-nums text-black">{m.value}</p>
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-black/40 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["SEO Audit", "On-page SEO", "Content Plan"].map((tag) => (
                    <span key={tag} className="rounded-full border border-black/10 px-2.5 py-0.5 text-[10px] font-medium text-black/50">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Case 3 — B2B Tech Brand */}
            <motion.div
              variants={item}
              className="flex flex-col rounded-2xl border border-black/[0.07] bg-white shadow-sm overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-between px-6 py-8">
                <div>
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90">SEO</span>
                  <p className="mt-3 text-sm font-medium text-white/70">Technology / B2B</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-5xl font-black text-white leading-none">38.2K</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/70">Impressions</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-heading text-xl font-bold text-black leading-snug">B2B Tech Brand</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/55 flex-1">
                  Established organic search presence in a competitive B2B niche through keyword research, on-page optimization, and a mid-funnel content strategy.
                </p>
                <div className="mt-4 rounded-xl px-4 py-3 bg-[#f0fdf4]">
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-green-600">Result</p>
                  <p className="text-sm font-semibold text-black/75">38.2K impressions and 236 clicks, with impressions tripling in the final month.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[{ label: "Impressions", value: "38.2K" }, { label: "Avg. Position", value: "14.5" }, { label: "Clicks", value: "236" }].map((m) => (
                    <div key={m.label} className="rounded-lg border border-black/[0.07] bg-black/[0.02] px-3 py-2 text-center">
                      <p className="text-sm font-black tabular-nums text-black">{m.value}</p>
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-black/40 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["On-page SEO", "Technical SEO", "Content Strategy"].map((tag) => (
                    <span key={tag} className="rounded-full border border-black/10 px-2.5 py-0.5 text-[10px] font-medium text-black/50">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 text-center"
          >
            <Link
              href="/work?service=seo"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-semibold text-black/70 transition-all duration-200 hover:border-black/40 hover:text-black"
            >
              View all SEO case studies
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Reviews ──────────────────────────────────────────────────────────── */}
      <ReviewsSection />

      {/* ── Whitepaper ───────────────────────────────────────────────────────── */}
      <WhitepaperSection />

      {/* ── Pricing ──────────────────────────────────────────────────────────── */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={item}
            className="text-center"
          >
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-bold text-black sm:text-4xl">
              Transparent pricing.<br />
              <span className="text-accent">No lock-in contracts.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-black/50">
              Start with an audit or go straight to ongoing optimization. Every engagement is scoped to your goals.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={container}
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3"
          >
            {/* Tier 1 — AEO Sprint */}
            <motion.div variants={item} className="flex flex-col rounded-2xl border border-black/10 bg-neutral-50 p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-black/40">One-Time</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-black">AEO Sprint</h3>
              <p className="mt-1 text-3xl font-heading font-bold text-black"><span className="text-accent">₹60,000</span></p>
              <p className="mt-0.5 text-xs text-black/40">approx. $715 USD</p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-black/60">
                {[
                  "Full content audit for answer opportunities",
                  "Answer gap analysis vs. top competitors",
                  "Schema markup implementation",
                  "10–20 answer-optimised content pieces",
                  "Priority action report",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#lead-form" className="mt-8 block rounded-full border border-black/20 px-6 py-3 text-center text-sm font-bold text-black transition-colors duration-200 hover:border-accent hover:text-accent">
                Get Started →
              </a>
            </motion.div>

            {/* Tier 2 — Monthly Retainer, featured */}
            <motion.div variants={item} className="relative flex flex-col rounded-2xl border-2 border-accent bg-black p-8 shadow-xl shadow-accent/10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white">Most Popular</span>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40">Monthly Retainer</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-white">Monthly AEO Retainer</h3>
              <p className="mt-1 text-3xl font-heading font-bold text-white"><span className="text-accent">₹45,000</span><span className="text-base font-normal text-white/40">/month</span></p>
              <p className="mt-0.5 text-xs text-white/35">approx. $535/month USD</p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-white/60">
                {[
                  "Everything in the AEO Sprint, ongoing",
                  "4 new answer-optimised pieces per month",
                  "Monthly schema audit & implementation",
                  "AI search visibility tracking",
                  "Dedicated AEO strategist",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#lead-form" className="mt-8 block rounded-full bg-accent px-6 py-3 text-center text-sm font-bold text-white transition-opacity duration-200 hover:opacity-90">
                Start Growing →
              </a>
            </motion.div>

            {/* Tier 3 — Enterprise */}
            <motion.div variants={item} className="flex flex-col rounded-2xl border border-black/10 bg-neutral-50 p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-black/40">Custom</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-black">Enterprise / Full-Stack</h3>
              <p className="mt-1 text-3xl font-heading font-bold text-black"><span className="text-accent">Custom</span> quote</p>
              <p className="mt-0.5 text-xs text-black/40">scoped to your goals</p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-black/60">
                {["AEO + SEO + GEO integration", "Multi-market content strategy", "Full technical implementation", "Executive reporting & attribution", "Dedicated team pod"].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#lead-form" className="mt-8 block rounded-full border border-black/20 px-6 py-3 text-center text-sm font-bold text-black transition-colors duration-200 hover:border-accent hover:text-accent">
                Request a Quote →
              </a>
            </motion.div>
          </motion.div>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={item}
            className="mt-8 text-center text-sm text-black/40"
          >
            INR pricing · USD equivalent shown · Cancel anytime · No setup fees
          </motion.p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      <section className="w-full bg-neutral-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={item}>
                <SectionLabel>FAQ</SectionLabel>
              </motion.div>
              <motion.h2
                variants={item}
                className="mt-6 text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl"
              >
                Questions about
                <br />
                <span className="text-accent">AEO, answered.</span>
              </motion.h2>
              <motion.p variants={item} className="mt-4 text-base leading-7 text-black/60">
                Still not sure if working with an AEO Agency or AI SEO Agency is right for your business? Talk to our
                strategists: we&apos;ll audit your current content and show you how SEO with AI captures missed
                answer opportunities.
              </motion.p>
              <motion.div variants={item} className="mt-8">
                <CTAButton href="/contact" variant="primary" size="lg">
                  Book a Free Strategy Call
                </CTAButton>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="divide-y divide-black/10 border-t border-black/10"
            >
              {faqData.map((f, i) => (
                <FaqItem
                  key={i}
                  q={f.q}
                  a={f.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────────────── */}
      <section className="w-full bg-black py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.div variants={item}>
              <SectionLabel dark>Get Started</SectionLabel>
            </motion.div>
            <motion.h2
              variants={item}
              className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Ready to become
              <br />
              <span className="text-accent">your industry&apos;s most-cited brand?</span>
            </motion.h2>
            <motion.p variants={item} className="mt-6 text-base leading-7 text-white/60 max-w-2xl mx-auto">
              Partner with an AEO Agency and AI SEO Agency to audit your content, elevate SEO with AI,
              and get a clear plan to dominate AI-powered search in your category. No retainer required to start.
            </motion.p>
            <motion.div
              variants={item}
              className="mt-10 w-full max-w-md mx-auto"
            >
              <LeadForm dark />
            </motion.div>
            <motion.p variants={item} className="mt-6 text-xs text-white/25">
              Serving brands in the USA, UK &amp; globally · Response within 24 hours
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Book a Meeting ───────────────────────────────────────────────────── */}
      <section id="book-meeting" className="w-full bg-black py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
            {/* Left: info */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:flex-1"
            >
              <motion.div variants={item}>
                <SectionLabel dark>Book a Free Consultation</SectionLabel>
              </motion.div>
              <motion.h2 variants={item} className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Let&apos;s Talk About<br />
                <span className="text-accent">Your AEO Strategy</span>
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-base leading-7 text-white/60">
                Book a free 30-minute strategy call. We&apos;ll audit your current content, identify where
                your brand is missing from AI answers, and show you exactly what it would take to fix it.
              </motion.p>
              <motion.div variants={item} className="mt-8 space-y-4">
                {[
                  { icon: "✓", text: "No sales pitch — just an honest AEO audit" },
                  { icon: "✓", text: "We'll show you which queries your competitors own" },
                  { icon: "✓", text: "Walk away with a clear 3-step action plan" },
                  { icon: "✓", text: "30 minutes, completely free" },
                ].map((point) => (
                  <div key={point.text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                      {point.icon}
                    </span>
                    <span className="text-sm text-white/70">{point.text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: booking calendar */}
            <div className="w-full lg:w-[520px] lg:shrink-0">
              <Suspense fallback={
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                  <div className="mx-auto h-6 w-6 rounded-full border-2 border-accent/40 border-t-accent animate-spin" />
                </div>
              }>
                <BookingCalendar />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <MobileStickyBar />
    </>
  );
}
