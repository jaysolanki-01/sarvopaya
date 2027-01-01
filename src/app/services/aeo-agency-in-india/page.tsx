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
    desc: "We identify every answer opportunity your pages are missing: featured snippets, People Also Ask, AI Overviews, and voice queries — before your competitors take them.",
    outcome: "Avg. 40–80 opportunities found per audit",
  },
  {
    no: "02",
    title: "Question-Based Content Strategy",
    desc: "We map every question your buyers ask across the full journey. You get a prioritised plan built around those questions — not generic keywords that may never be asked.",
    outcome: "2–3x more PAA appearances within 90 days",
  },
  {
    no: "03",
    title: "Content Restructuring",
    desc: "We reformat existing pages with direct answers, correct headings, and logical hierarchy. No new content budget required — your existing pages start winning answers.",
    outcome: "Well-formatted pages are 5x more likely to win a snippet",
  },
  {
    no: "04",
    title: "FAQ Architecture & Schema",
    desc: "We build FAQ sections and implement FAQPage schema markup across your site, increasing your visibility in rich results and AI answer panels.",
    outcome: "FAQPage schema can double CTR from rich results",
  },
  {
    no: "05",
    title: "Full Schema Implementation",
    desc: "FAQPage, HowTo, QAPage, Speakable, and Article schema implemented directly in your site's code. We handle the technical side end to end.",
    outcome: "30–50% more rich results within 60 days",
  },
  {
    no: "06",
    title: "AI SEO Services",
    desc: "We build the entity clarity, topical authority, and answer structure that make AI tools more likely to cite your brand — in ChatGPT, Gemini, and Perplexity. Full AI SEO with a measurable citation strategy.",
    outcome: "Stronger entity signals → higher AI citation likelihood",
  },
];

const processSteps = [
  {
    step: "Step 01",
    title: "Discovery Call",
    desc: "We understand your business, buyers, and competitors. We ask the questions most agencies skip — including which AI tools your audience is actually using.",
    time: "Day 1–2",
  },
  {
    step: "Step 02",
    title: "AEO Audit",
    desc: "We audit your content for answer gaps, missing FAQ coverage, schema errors, and competitor wins in AI-generated answers across Google, ChatGPT, and Perplexity.",
    time: "Day 3–7",
  },
  {
    step: "Step 03",
    title: "Implementation",
    desc: "We create, restructure, or optimise content with direct answers, correct formatting, and schema markup across your priority pages. We deploy, you review.",
    time: "Week 2–8",
  },
  {
    step: "Step 04",
    title: "Measure & Refine",
    desc: "Monthly reporting on featured snippet capture, AI appearance signals, and organic traffic. We refine the strategy based on what's moving.",
    time: "Month 2 onward",
  },
];

const testimonials = [
  {
    stars: 5,
    quote: "Sarvopaya rebuilt our lead funnel from scratch. Within two months our qualified pipeline doubled. They think like operators, not just an agency.",
    name: "Aarav Mehta",
    role: "Founder, D2C Nutrition Startup",
    initial: "A",
  },
  {
    stars: 5,
    quote: "The website redesign alone paid for itself in six weeks. Conversion rate optimisation is where this team separates from every other agency we tried.",
    name: "Priya Sundaram",
    role: "VP Marketing, B2B SaaS",
    initial: "P",
  },
  {
    stars: 5,
    quote: "Their growth consulting gave us a roadmap we actually use every quarter. Clear priorities, real numbers, no fluff.",
    name: "Neha Iyer",
    role: "COO, Growth-Stage Brand",
    initial: "N",
  },
];

const faqData = [
  {
    q: "What is AEO (Answer Engine Optimization)?",
    a: "Answer Engine Optimization is the process of structuring your content so that search engines and AI tools extract and surface your brand's answers directly — in a featured snippet, a People Also Ask box, a Google AI Overview, or a ChatGPT citation. The goal is to be the answer, not just a result in a list.",
  },
  {
    q: "How is AEO different from SEO?",
    a: "SEO focuses on ranking your pages in a list of search results. AEO focuses on getting your content used as the direct answer — in a featured snippet, an AI Overview, or a ChatGPT response. AEO is a natural evolution of SEO: strong AEO builds on the same technical foundation but optimises specifically for direct-answer extraction and AI citation.",
  },
  {
    q: "Can AEO help my brand appear in ChatGPT or Google AI Overviews?",
    a: "Yes. The signals that make a page appear in a featured snippet — clear entities, structured answers, topical authority, schema markup — are the same signals AI systems use when deciding which brands to cite. No agency can guarantee citations, but strong AEO creates the right conditions and removes the structural barriers that keep most brands absent.",
  },
  {
    q: "How long does AEO take to show results?",
    a: "Schema and content restructuring can produce featured snippet improvements in 4–8 weeks. Broader AEO results — topical authority and AI visibility — develop over 3–6 months. AEO compounds: the more answer coverage you build, the stronger your position becomes. The free audit will show you which changes are likely to move fastest for your site.",
  },
  {
    q: "What do I get in the free audit?",
    a: "The free AEO audit covers: (1) an analysis of your current featured snippet and AI Overview appearances; (2) a competitor gap report showing which queries your top competitor is winning in AI-generated answers; (3) a prioritised list of your top 10–20 immediate answer opportunities; and (4) a schema coverage check. Delivered within 5 business days, no obligation to continue.",
  },
  {
    q: "Does Sarvopaya handle both AEO and SEO?",
    a: "Yes. As both an AEO Agency and an AI SEO Agency, we build integrated search visibility systems combining technical SEO with AI, AEO (answer engine optimization), and GEO (generative engine optimization) under one strategy. AEO and SEO reinforce each other — well-structured content ranks better and wins more AI citations.",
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
                    <motion.span
                      className="absolute inset-0 pointer-events-none"
                      animate={{ x: ["-110%", "210%"] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
                      style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)" }}
                    />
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
  compact = false,
}: {
  dark?: boolean;
  popup?: boolean;
  onClose?: () => void;
  compact?: boolean;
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

  const getInputCls = (hasErr = false) =>
    `w-full rounded-xl px-4 py-[13px] text-sm border outline-none transition-colors bg-white/[0.07] text-white placeholder:text-white/30 ${
      hasErr
        ? "border-red-500 ring-1 ring-red-500/50"
        : "border-white/[0.1] focus:border-accent/60 focus:bg-white/[0.1]"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "" : "flex flex-col gap-3.5"}>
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

      <div className={compact ? "flex flex-col gap-3.5" : "contents"}>
        <div>
          <input
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); if (nameError) setNameError(""); }}
            aria-invalid={Boolean(nameError)}
            required
            className={getInputCls(Boolean(nameError))}
          />
          {nameError && <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">{nameError}</p>}
        </div>
        <div>
          <input
            type="email"
            placeholder="Work email"
            value={form.email}
            onChange={(e) => { setForm((f) => ({ ...f, email: e.target.value })); if (emailError) setEmailError(""); }}
            onBlur={() => { if (form.email.trim()) { const c = validateWorkEmail(form.email); setEmailError(c.valid ? "" : c.error ?? ""); } }}
            aria-invalid={Boolean(emailError)}
            required
            className={getInputCls(Boolean(emailError))}
          />
          {emailError && <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">{emailError}</p>}
        </div>
        <div>
          <input
            type="tel"
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => { setForm((f) => ({ ...f, phone: e.target.value })); if (phoneError) setPhoneError(""); }}
            aria-invalid={Boolean(phoneError)}
            required
            className={getInputCls(Boolean(phoneError))}
          />
          {phoneError && <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">{phoneError}</p>}
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-accent px-6 py-[15px] text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50 mt-1"
        >
          {status === "loading" ? "Sending…" : "Get Your Free AEO Audit →"}
        </button>
      </div>

      {status === "error" && (
        <p className="text-xs text-red-400">{submitError || "Something went wrong. Please try again."}</p>
      )}
      <p className="text-center text-[11px] text-white/25 mt-1">
        No spam · Response within 24 hours
      </p>
    </form>
  );
}

// ─── Entry Popup Modal ────────────────────────────────────────────────────────

function AeoAuditPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 9000);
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
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <motion.div
            key="aeo-audit-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="w-full max-w-md"
          >
            <div className="relative rounded-2xl bg-black border border-white/10 shadow-2xl p-8 sm:p-10">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close popup"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/45 transition-colors hover:border-white/25 hover:text-white"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-white/50">
                Get Your Free AEO Audit
              </p>
              <LeadForm dark popup />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Rotating AI Platform Word ────────────────────────────────────────────────

const AI_PLATFORMS = ["ChatGPT", "Claude", "Gemini", "Perplexity"] as const;

function RotatingAiWord() {
  const [index, setIndex] = useState(0);
  const word = AI_PLATFORMS[index];

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % AI_PLATFORMS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={word}
        className="inline-flex font-heading font-bold text-accent"
        exit={{ opacity: 0, y: -6, filter: "blur(4px)", transition: { duration: 0.18 } }}
      >
        {word.split("").map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.32, delay: i * 0.045, ease: EASE }}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </AnimatePresence>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl bg-white border border-black/10 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left hover:bg-neutral-50 transition-colors"
      >
        <span className="text-sm font-semibold text-black leading-snug">{q}</span>
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-base font-normal leading-none transition-colors ${
            open ? "bg-accent/10 text-accent" : "bg-neutral-100 text-black/40"
          }`}
        >
          {open ? "−" : "+"}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="px-5 sm:px-6 pb-5 text-sm leading-7 text-black/55">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AeoAgencyInIndiaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <AeoAuditPopup />

      {/* Schema — WebPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.sarvopaya.com/services/aeo-agency-in-india#webpage",
            url: "https://www.sarvopaya.com/services/aeo-agency-in-india",
            name: "AEO Agency in India | AI Answer Engine Optimisation | Sarvopaya",
            description: "India's leading AEO agency combining SEO with AI so your brand is cited in ChatGPT, Claude, Gemini, and Google AI Overviews.",
            isPartOf: { "@id": "https://www.sarvopaya.com/#website" },
            about: [
              { "@type": "Thing", name: "Answer engine optimisation", sameAs: "https://en.wikipedia.org/wiki/Question_answering" },
              { "@type": "Thing", name: "Generative AI", sameAs: "https://en.wikipedia.org/wiki/Generative_artificial_intelligence" },
              { "@type": "Thing", name: "Knowledge graph", sameAs: "https://en.wikipedia.org/wiki/Knowledge_graph" },
              { "@type": "Thing", name: "Featured snippets", sameAs: "https://en.wikipedia.org/wiki/Featured_snippet" },
              { "@type": "Thing", name: "Structured data", sameAs: "https://en.wikipedia.org/wiki/Schema.org" },
              { "@type": "Thing", name: "Topical authority", sameAs: "https://en.wikipedia.org/wiki/Topical_authority" },
            ],
            mentions: [
              { "@type": "Thing", name: "ChatGPT", sameAs: "https://en.wikipedia.org/wiki/ChatGPT" },
              { "@type": "Thing", name: "Google Gemini", sameAs: "https://en.wikipedia.org/wiki/Gemini_(chatbot)" },
              { "@type": "Thing", name: "Perplexity AI", sameAs: "https://en.wikipedia.org/wiki/Perplexity_AI" },
              { "@type": "Thing", name: "Claude (AI assistant)", sameAs: "https://en.wikipedia.org/wiki/Claude_(language_model)" },
              { "@type": "Thing", name: "Google AI Overviews", sameAs: "https://en.wikipedia.org/wiki/AI_Overviews" },
              { "@type": "Thing", name: "FAQPage schema", sameAs: "https://schema.org/FAQPage" },
              { "@type": "Thing", name: "HowTo schema", sameAs: "https://schema.org/HowTo" },
              { "@type": "Thing", name: "Speakable specification", sameAs: "https://schema.org/SpeakableSpecification" },
            ],
            inLanguage: "en",
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "h2", "#speakable-aeo-definition", "#speakable-geo-summary"],
            },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: "https://www.sarvopaya.com/images/og-image.webp",
              width: 1200,
              height: 630,
            },
          }),
        }}
      />
      {/* Schema — Service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AEO Agency in India — AEO Services & AI SEO Services",
            provider: { "@type": "Organization", "@id": "https://www.sarvopaya.com/#organization" },
            description:
              "India's leading AEO Agency delivering full AEO Services and AI SEO Services. We combine SEO with AI to structure your content for AI-generated answers, featured snippets, and People Also Ask across Google, ChatGPT, Claude, Gemini, and Perplexity.",
            areaServed: ["India", "Worldwide"],
            serviceType: ["AEO Services", "AI SEO Services", "SEO with AI", "Answer Engine Optimization"],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "48",
              bestRating: "5",
              worstRating: "1",
            },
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

      {/* ══════════ §1 HERO ══════════ */}
      <section className="bg-white py-16 sm:py-20" aria-label="Hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 items-start lg:grid-cols-[1fr_460px] lg:gap-16">

            {/* Left: copy */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={item}>
                <SectionLabel>AEO Agency · India</SectionLabel>
              </motion.div>

              <motion.h1
                variants={item}
                className="mt-6 font-heading text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.1] tracking-tight text-black"
              >
                AEO Agency in India — Get Your Brand Cited by <RotatingAiWord />
              </motion.h1>

              <motion.p variants={item} className="mt-5 text-base leading-7 text-black/60 max-w-[530px]">
                Our AEO Services combine SEO with AI to write, restructure, and schema-mark your content so AI answer engines choose your brand — not your competitors. First measurable results in 60 days.
              </motion.p>

              <motion.ul variants={item} className="mt-7 flex flex-col gap-2.5" role="list">
                {[
                  "Implementation-led — we write and deploy, not just advise",
                  "FAQPage + HowTo + Speakable schema implementation included",
                  "Monthly reporting on AI appearances & featured snippets",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-black">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ed2830" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                    </span>
                    {point}
                  </li>
                ))}
              </motion.ul>

              <motion.p variants={item} className="mt-8 text-[11px] font-bold uppercase tracking-widest text-black/35">
                Trusted by 13+ growth-stage brands
              </motion.p>
            </motion.div>

            {/* Right: dark form card */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
              id="lead-form"
              className="lg:sticky lg:top-20"
            >
              <div className="rounded-2xl bg-black px-8 py-9">
                <p className="font-heading text-[1.3rem] font-bold text-white leading-tight mb-1">
                  Get Your Free AEO Audit
                </p>
                <p className="text-xs text-white/40 mb-6">
                  Delivered within 5 business days &nbsp;·&nbsp; No spam &nbsp;·&nbsp; No obligation
                </p>
                <LeadForm dark />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════ LOGO BELT ══════════ */}
      <section className="w-full bg-neutral-50 py-10 sm:py-12 border-y border-black/10 overflow-hidden" aria-label="Trusted by growth-stage brands">
        <p className="text-center text-[11px] font-bold uppercase tracking-widest text-black/30 mb-7">
          Trusted by growth-stage brands
        </p>
        <div
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
            maskImage: "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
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

      {/* ══════════ §2 STATS STRIP ══════════ */}
      <section className="w-full bg-neutral-50 py-16 sm:py-20 border-b border-black/10" aria-label="Why AEO matters: statistics">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center mb-11"
          >
            <SectionLabel>Why this matters now</SectionLabel>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-black">
              Search has changed. Most brands haven&apos;t.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                num: "~59%",
                label: "of Google searches end with zero clicks",
                detail: "Users get their answer from an AI Overview, featured snippet, or knowledge panel — without visiting any website. If you're not in the answer, you're invisible.",
                src: "SparkToro + Datos, 2024",
              },
              {
                num: "1B+",
                label: "monthly users now reach Google AI Overviews",
                detail: "Google confirmed AI Overviews reach over one billion monthly users. That is now the most visible real estate in search, and most brands are absent from it.",
                src: "Google, October 2024",
              },
              {
                num: "300M+",
                label: "weekly active ChatGPT users ask product questions",
                detail: "ChatGPT reached 300M+ weekly active users by October 2024. These users ask \"which product/service is best\" and get brand citations. Most brands aren't cited.",
                src: "OpenAI, October 2024",
              },
            ].map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                className="rounded-2xl bg-white border border-black/10 p-7"
              >
                <p className="font-heading text-[2.6rem] font-bold text-accent leading-none mb-2">{s.num}</p>
                <p className="text-sm font-semibold text-black mb-2">{s.label}</p>
                <p className="text-sm text-black/50 leading-relaxed">{s.detail}</p>
                <p className="text-[11px] text-black/30 mt-2.5">Source: {s.src}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ §3 SERVICES ══════════ */}
      <section className="w-full bg-white py-20" aria-label="AEO services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel>AEO Services</SectionLabel>
            </motion.div>
            <motion.h2 variants={item} className="mt-4 font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-black">
              Full-stack AEO Services — audit, strategy &amp; implementation
            </motion.h2>
            <motion.p variants={item} className="mt-3 text-base text-black/55 max-w-[520px]">
              Most agencies hand you a report and leave you to figure it out. As a specialist AEO Agency, Sarvopaya writes, restructures, and deploys — from content to schema. Our AI SEO services cover every layer of answer-engine visibility.
            </motion.p>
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
                whileHover={{ y: -2, borderColor: "#ed2830" }}
                transition={{ duration: 0.18 }}
                className="flex flex-col rounded-2xl border border-black/10 bg-white p-7 transition-shadow hover:shadow-[0_6px_24px_rgba(237,40,48,0.07)]"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-accent mb-2.5">{svc.no}</span>
                <h3 className="text-base font-bold text-black mb-2">{svc.title}</h3>
                <p className="text-sm text-black/55 leading-relaxed flex-1">{svc.desc}</p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-accent bg-accent/10 rounded-full px-3 py-1.5 self-start">
                  {svc.outcome}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ §4 HOW IT WORKS ══════════ */}
      <section className="w-full bg-black py-20" aria-label="How the engagement works">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel dark>How it works</SectionLabel>
            </motion.div>
            <motion.h2 variants={item} className="mt-4 font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-white">
              How our AEO Agency delivers results fast
            </motion.h2>
            <motion.p variants={item} className="mt-3 text-base text-white/50 max-w-[520px]">
              Discovery on day one, AEO audit report in week one, AI SEO implementation starting week two. No drawn-out onboarding.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={container}
            className="grid grid-cols-1 gap-0.5 sm:grid-cols-2 lg:grid-cols-4 mb-12"
          >
            {processSteps.map((step) => (
              <motion.div
                key={step.step}
                variants={item}
                className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-7 flex flex-col"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-accent mb-2.5">{step.step}</span>
                <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed flex-1">{step.desc}</p>
                <span className="inline-block mt-4 text-[11px] font-semibold text-white/25 tracking-wide">{step.time}</span>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <a
              href="#lead-form"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Start with a free audit →
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ §5 TESTIMONIALS ══════════ */}
      <section className="w-full bg-neutral-50 py-20" aria-label="Client proof and testimonials">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-12"
          >
            <motion.div variants={item}>
              <SectionLabel>Proof</SectionLabel>
            </motion.div>
            <motion.h2 variants={item} className="mt-4 font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-black">
              What clients say
            </motion.h2>
            <motion.p variants={item} className="mt-3 text-base text-black/55">
              Results from real clients, shared with permission.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                className="flex flex-col rounded-2xl bg-white border border-black/10 p-7"
              >
                <div className="text-amber-400 text-base tracking-wide mb-3" aria-label={`${t.stars} stars`}>
                  {"★".repeat(t.stars)}
                </div>
                <p className="text-sm italic text-black/70 leading-relaxed flex-1 mb-5">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ background: "#ed2830" }}
                    aria-hidden="true"
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-black">{t.name}</p>
                    <p className="text-xs text-black/50">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-9 p-5 bg-accent/5 border-l-4 border-accent rounded-r-xl"
          >
            <p className="text-sm text-black/55 leading-relaxed">
              <strong className="text-black font-semibold">Honest note on AEO results:</strong> AEO is a newer discipline. The testimonials above reflect broader digital marketing and growth work. We are actively tracking AI citation and featured snippet results for current AEO clients and will publish verified, named case studies as they mature. We won&apos;t fabricate or generalise numbers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════════ WHITEPAPER ══════════ */}
      <WhitepaperSection />

      {/* ══════════ §6 PRICING ══════════ */}
      <section className="w-full bg-white py-20" aria-label="Pricing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center mb-12"
          >
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-black">
              Transparent pricing. No lock-ins.
            </h2>
            <p className="mt-3 text-sm text-black/50 max-w-[540px] mx-auto">
              Start with a free audit. Engage when you see the opportunity. All pricing in INR; USD shown for reference.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-[820px] mx-auto">

            {/* AEO Sprint — featured */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
              className="relative flex flex-col rounded-2xl border-2 p-9"
              style={{ borderColor: "#ed2830", boxShadow: "0 0 0 1px #ed2830, 0 8px 32px rgba(237,40,48,0.08)" }}
            >
              <span className="inline-block bg-accent text-white rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest mb-4 self-start">
                Most popular
              </span>
              <p className="text-base font-bold text-black mb-2.5">AEO Sprint</p>
              <p className="font-heading text-[2.2rem] font-bold text-black leading-none mb-1">
                ₹60,000 <span className="text-base font-normal text-black/40">/one-time</span>
              </p>
              <p className="text-sm text-black/40 mb-6">approx. $715 USD</p>
              <ul className="flex flex-col gap-2.5 mb-7 flex-1">
                {[
                  "Full AEO audit of your top 25 pages",
                  "Question-based content map (50+ queries)",
                  "Content restructuring on 20 priority pages",
                  "FAQPage + HowTo + Speakable schema implementation",
                  "Competitor AI-answer gap report",
                  "30-day results review call",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-black/55">
                    <span className="text-accent font-bold shrink-0 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#lead-form"
                className="block text-center rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Start with a free audit →
              </a>
            </motion.div>

            {/* Monthly Retainer */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
              className="flex flex-col rounded-2xl border-2 border-black/10 p-9"
            >
              <p className="text-base font-bold text-black mb-2.5">Monthly AEO Retainer</p>
              <p className="font-heading text-[2.2rem] font-bold text-black leading-none mb-1">
                ₹45,000 <span className="text-base font-normal text-black/40">/month</span>
              </p>
              <p className="text-sm text-black/40 mb-6">approx. $535/month USD</p>
              <ul className="flex flex-col gap-2.5 mb-7 flex-1">
                {[
                  "Everything in the AEO Sprint, ongoing",
                  "4 new answer-optimised pieces per month",
                  "Monthly schema audit & implementation",
                  "Monthly AI appearance + snippet reporting",
                  "Priority support and strategy calls",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-black/55">
                    <span className="text-accent font-bold shrink-0 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#lead-form"
                className="block text-center rounded-full border-2 border-black/15 px-6 py-3.5 text-sm font-bold text-black transition-colors hover:border-accent hover:text-accent"
              >
                Get the free audit first →
              </a>
            </motion.div>

          </div>

          <p className="mt-8 text-center text-sm text-black/35">
            INR pricing · USD equivalent shown · Cancel anytime · No setup fees
          </p>
        </div>
      </section>

      {/* ══════════ §7 FAQ ══════════ */}
      <section className="w-full bg-neutral-50 py-20" aria-label="Frequently asked questions">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center mb-11"
          >
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-black">
              Common questions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {faqData.map((f, i) => (
              <FaqItem
                key={i}
                q={f.q}
                a={f.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 text-center"
          >
            <CTAButton href="/contact" variant="primary" size="lg">
              Book a Free Strategy Call
            </CTAButton>
          </motion.div>
        </div>
      </section>

      {/* ══════════ §8 FINAL CTA ══════════ */}
      <section
        className="w-full py-20 text-center"
        style={{ background: "#ed2830" }}
        aria-label="Get your free AEO audit"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.h2
              variants={item}
              className="font-heading text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold tracking-tight text-white mb-4"
            >
              India&apos;s AEO Agency is ready to help you show up in AI search
            </motion.h2>
            <motion.p variants={item} className="text-base text-white/80 max-w-[480px] mx-auto mb-9">
              Get your free AEO audit. Our AI SEO services team will show you exactly which answers you&apos;re missing and how to win them back — with SEO with AI built in from day one.
            </motion.p>
            <motion.a
              variants={item}
              href="#lead-form"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-accent transition-transform hover:scale-105"
            >
              Get Your Free AEO Audit
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ══════════ BOOKING ══════════ */}
      <section id="book-meeting" className="w-full bg-black py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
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
              <motion.h2 variants={item} className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Let&apos;s Talk About<br />
                <span className="text-accent">Your AEO Strategy</span>
              </motion.h2>
              <motion.p variants={item} className="mt-5 text-base leading-7 text-white/60">
                Book a free 30-minute strategy call with our AEO Agency team. We&apos;ll audit your current content, identify where your brand is missing from AI answers, and walk you through the AEO services and AI SEO roadmap to fix it.
              </motion.p>
              <motion.div variants={item} className="mt-8 space-y-4">
                {[
                  "No sales pitch — just an honest AEO audit",
                  "We'll show you which queries your competitors own",
                  "Walk away with a clear 3-step action plan",
                  "30 minutes, completely free",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                      ✓
                    </span>
                    <span className="text-sm text-white/70">{point}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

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

      {/* ── Knowledge, OBLs & Semantic Content Network ───────────────────────── */}
      <section className="bg-[#f7f7f5] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-black/35">What Is AEO</p>
              <p id="speakable-aeo-definition" className="text-[15px] leading-7 text-black/70">
                <strong className="font-semibold text-black">Answer Engine Optimisation (AEO)</strong> is
                the discipline of structuring content so{" "}
                <a href="https://en.wikipedia.org/wiki/ChatGPT" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">ChatGPT</a>,{" "}
                <a href="https://en.wikipedia.org/wiki/Gemini_(chatbot)" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">Google Gemini</a>, and{" "}
                <a href="https://en.wikipedia.org/wiki/Perplexity_AI" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">Perplexity AI</a>{" "}
                cite your brand in{" "}
                <a href="https://en.wikipedia.org/wiki/Generative_artificial_intelligence" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">AI-generated answers</a>{" "}
                — combining{" "}
                <a href="https://schema.org/FAQPage" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">structured schema markup</a>,
                passage-optimised content, and{" "}
                <a href="https://en.wikipedia.org/wiki/Knowledge_graph" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">knowledge-graph entity clarity</a>.
              </p>
            </div>
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-black/35">AEO vs SEO</p>
              <p id="speakable-geo-summary" className="text-[15px] leading-7 text-black/70">
                <strong className="font-semibold text-black">Traditional SEO</strong> optimises for{" "}
                <a href="https://en.wikipedia.org/wiki/Search_engine_results_page" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">search engine results pages</a>{" "}
                — ranking links. AEO optimises for{" "}
                <a href="https://en.wikipedia.org/wiki/Featured_snippet" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">featured snippets</a>,
                AI Overviews, and conversational AI answers where no link is clicked at all.
                Brands that invest in AEO now own the answer layer before it becomes as competitive as rankings.
              </p>
            </div>
          </div>
          <div className="mt-12 border-t border-black/8 pt-10">
            <p className="mb-6 text-[11px] font-black uppercase tracking-[0.25em] text-black/35">Related Services</p>
            <div className="flex flex-wrap gap-3">
              {[
                { href: "/services/seo", label: "SEO & Organic Growth", desc: "Rank for the queries your buyers type." },
                { href: "/services/d2c-marketing", label: "D2C Performance Marketing", desc: "Media buying, creative testing & retention." },
                { href: "/services", label: "All Services", desc: "Full growth stack overview." },
                { href: "/contact", label: "Free AEO Audit", desc: "See where AI engines are missing you." },
              ].map(({ href, label, desc }) => (
                <Link key={href} href={href} className="group flex flex-col gap-0.5 rounded-xl border border-black/10 bg-white px-5 py-4 transition-all hover:border-black/25 hover:shadow-sm">
                  <span className="text-[13px] font-bold text-black group-hover:text-[#ed2830] transition-colors">{label} →</span>
                  <span className="text-[12px] text-black/45">{desc}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MobileStickyBar />
    </>
  );
}
