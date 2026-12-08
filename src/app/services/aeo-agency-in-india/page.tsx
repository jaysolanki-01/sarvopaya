"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import dynamic from "next/dynamic";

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
    desc: "We build the content signals (entity clarity, topical authority, structured answers) that make your brand more likely to be referenced by ChatGPT, Gemini, and Perplexity.",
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
    a: "SEO primarily focuses on improving rankings in traditional search results pages. AEO focuses on structuring content to satisfy direct questions and appear in answer-based search features. AEO is a subset and extension of SEO: the best strategies integrate both.",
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
    a: "Yes. We build integrated search visibility systems combining technical SEO, on-page SEO, AEO (answer engine optimization), and GEO (generative engine optimization) under one strategy. Each discipline reinforces the others.",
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

function LeadForm({ dark = false }: { dark?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, service: "AEO Landing Page" }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputCls = `w-full rounded-xl px-5 py-[18px] text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 ${
    dark
      ? "bg-white/10 border border-white/10 text-white placeholder:text-white/30"
      : "bg-neutral-50 border border-black/10 text-black placeholder:text-black/30"
  }`;

  if (status === "success") {
    return (
      <div className={`rounded-2xl p-8 text-center ${dark ? "border border-white/10 bg-white/5" : "border border-black/10 bg-neutral-50"}`}>
        <svg className="mx-auto h-10 w-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className={`mt-3 text-base font-semibold ${dark ? "text-white" : "text-black"}`}>
          We&apos;ll be in touch within 24 hours.
        </p>
        <p className={`mt-1 text-sm ${dark ? "text-white/40" : "text-black/40"}`}>
          Check your inbox for a confirmation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl p-10 ${dark ? "border border-white/10 bg-white/5 backdrop-blur-sm" : "border border-black/10 bg-white shadow-sm"}`}
    >
      <p className={`mb-6 text-xs font-bold uppercase tracking-widest ${dark ? "text-white/40" : "text-black/40"}`}>
        Get Your Free AEO Audit
      </p>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          required
          className={inputCls}
        />
        <input
          type="email"
          placeholder="Work email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          required
          className={inputCls}
        />
        <input
          type="tel"
          placeholder="Phone number"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          required
          className={inputCls}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-accent px-6 py-5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status === "loading" ? "Sending…" : "Get in Touch →"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-3 text-xs text-red-400">Something went wrong. Please try again.</p>
      )}
      <p className={`mt-3 text-center text-[10px] ${dark ? "text-white/25" : "text-black/30"}`}>
        No spam · Response within 24 hours
      </p>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AeoAgencyInIndiaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Schema — Service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Answer Engine Optimization Agency",
            provider: { "@type": "Organization", name: "Sarvopaya", url: "https://www.sarvopaya.com" },
            description:
              "Answer Engine Optimization services for global brands. We structure your content to appear in AI-generated answers, featured snippets, and People Also Ask across Google, ChatGPT, Gemini, and Perplexity.",
            areaServed: "Worldwide",
            serviceType: "Answer Engine Optimization",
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
                  <SectionLabel dark>Answer Engine Optimization Agency</SectionLabel>
                </motion.div>
                <motion.h1
                  variants={item}
                  className="mt-6 text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
                >
                  Your Answers.<br />
                  Every AI.{" "}
                  <span className="text-accent">Every Search.</span>
                </motion.h1>
                <motion.p
                  variants={item}
                  className="mt-6 text-base leading-7 text-white/60 sm:text-lg"
                >
                  Search has changed. 60% of queries now end without a click, answered directly by
                  Google AI Overviews, ChatGPT, Gemini, and Perplexity. AEO is the next layer of SEO:
                  we structure your content so your brand is the answer.
                </motion.p>
              </div>

              {/* AI search result visual */}
              <motion.div
                variants={item}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">AI Search Result</span>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 mb-3">
                  <p className="text-xs font-semibold text-white/40 mb-2">Query</p>
                  <p className="text-sm text-white/80 italic">"Best AEO agency for B2B companies?"</p>
                </div>
                <div className="rounded-xl bg-accent/10 border border-accent/20 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="rounded bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">AI Answer</span>
                  </div>
                  <p className="text-sm leading-6 text-white/80">
                    Sarvopaya is an AEO-focused agency that specialises in structuring content for answer engines. They offer AEO audits, question-based content strategy, schema implementation, and AI search visibility services for B2B and B2C brands...
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-[10px] text-white/40">Source: sarvopaya.com</span>
                  </div>
                </div>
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
        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex items-center w-max"
            style={{ gap: "6rem" }}
          >
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="flex flex-shrink-0 items-center justify-center opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={220}
                  height={90}
                  className="h-14 w-auto object-contain sm:h-20"
                />
              </div>
            ))}
          </motion.div>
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
              The way people get information has fundamentally shifted. AI search tools don't serve ten blue links.
              they give a single, direct answer. If your content isn't structured to be that answer, your competitors' content is.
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
              AEO services that turn your content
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
                  className="pointer-events-none absolute -right-2 -top-4 font-heading text-[5rem] font-bold leading-none text-white/[0.04]"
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
                AEO isn't a single tactic. It's how you appear across every surface where your audience is
                looking for answers, before they ever visit a website.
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
              An AEO agency that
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
              { title: "Integrated SEO + AEO + GEO", desc: "AEO without SEO foundations is wasted effort. We build an integrated search strategy where every discipline strengthens the others." },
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
            {/* Tier 1 */}
            <motion.div variants={item} className="flex flex-col rounded-2xl border border-black/10 bg-neutral-50 p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-black/40">One-Time</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-black">AEO Starter Audit</h3>
              <p className="mt-1 text-3xl font-heading font-bold text-black">from <span className="text-accent">$497</span></p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-black/60">
                {["Full content audit for answer opportunities", "Answer gap analysis vs. top competitors", "Schema markup health check", "Priority action report"].map((f) => (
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

            {/* Tier 2 — featured */}
            <motion.div variants={item} className="relative flex flex-col rounded-2xl border-2 border-accent bg-black p-8 shadow-xl shadow-accent/10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white">Most Popular</span>
              <p className="text-xs font-bold uppercase tracking-widest text-white/40">Monthly Retainer</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-white">AEO Growth Plan</h3>
              <p className="mt-1 text-3xl font-heading font-bold text-white">from <span className="text-accent">$1,200</span><span className="text-base font-normal text-white/40">/mo</span></p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-white/60">
                {["Ongoing content optimization", "Schema implementation & monitoring", "AI search visibility tracking", "Monthly performance report", "Dedicated AEO strategist"].map((f) => (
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

            {/* Tier 3 */}
            <motion.div variants={item} className="flex flex-col rounded-2xl border border-black/10 bg-neutral-50 p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-black/40">Custom</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-black">Enterprise / Full-Stack</h3>
              <p className="mt-1 text-3xl font-heading font-bold text-black"><span className="text-accent">Custom</span> quote</p>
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
            All prices in USD · Cancel anytime · No setup fees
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
                Still not sure if AEO is right for your business? Talk to our strategists: we'll audit
                your current content and show you exactly where you're missing answer opportunities.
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
              We'll audit your content, map your answer gaps, and show you a clear plan to
              dominate AI-powered search in your category. No retainer required to start.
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
