"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const EASE = [0.16, 1, 0.3, 1] as const;
const BG = "#050505";
const BG2 = "#0c0c0c";
const BORDER = "rgba(255,255,255,0.06)";
const RED = "#ed2830";

const up = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };
const seq = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };

const services = [
  {
    index: "01",
    title: "Social Media Marketing",
    desc: "Content-led social strategy across Instagram, LinkedIn and YouTube that builds brand equity and drives measurable pipeline. Organic + paid, working together.",
    href: "/services/social-media-marketing",
    tags: ["Instagram", "LinkedIn", "YouTube", "Content Strategy"],
  },
  {
    index: "02",
    title: "Search Engine Optimisation",
    desc: "Organic search that compounds. Technical SEO, content strategy, link acquisition and AI search optimisation to own your category and reduce paid dependency.",
    href: "/services/seo",
    tags: ["Technical SEO", "Content", "Link Building", "GEO / AI Search"],
  },
  {
    index: "03",
    title: "D2C Marketing",
    desc: "Full-stack D2C growth: brand positioning, paid acquisition, retention loops, and community for consumer brands ready to scale profitably.",
    href: "/services/d2c-marketing",
    tags: ["D2C", "Meta Ads", "Retention", "Community"],
  },
  {
    index: "04",
    title: "Performance Advertising",
    desc: "Meta, Google and programmatic campaigns optimised for real ROI. We manage the full funnel — from creative strategy to conversion tracking — with zero guesswork.",
    href: "/services/advertising",
    tags: ["Meta Ads", "Google Ads", "Programmatic", "Creative Strategy"],
  },
];

const stats = [
  { value: "10×", label: "ROAS delivered for clients" },
  { value: "60K+", label: "App installs in one campaign" },
  { value: "₹2.06", label: "Cost per install achieved" },
  { value: "15 days", label: "To 10× ROAS on new campaigns" },
];

export default function LeadGenerationPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroIv = useInView(heroRef, { once: true, amount: 0.3 });
  const statsRef = useRef<HTMLDivElement>(null);
  const statsIv = useInView(statsRef, { once: true, amount: 0.3 });
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsIv = useInView(cardsRef, { once: true, amount: 0.1 });

  return (
    <div style={{ background: BG }} className="min-h-screen">
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "75svh", display: "flex", alignItems: "center" }}
        ref={heroRef}
      >
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: BORDER }} />
        <div className="mx-auto max-w-7xl px-4 py-36 sm:px-6 lg:px-8">
          <motion.div variants={seq} initial="hidden" animate={heroIv ? "show" : "hidden"}>
            <motion.p
              variants={up}
              className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em]"
              style={{ color: RED }}
            >
              Lead Generation & Growth Marketing
            </motion.p>
            <motion.h1
              variants={up}
              className="font-bold uppercase text-white"
              style={{ fontSize: "clamp(44px,9vw,110px)", lineHeight: 0.9, letterSpacing: "-0.02em" }}
            >
              MORE TRAFFIC.<br />
              BETTER LEADS.<br />
              <span style={{ color: RED }}>MORE SALES.</span>
            </motion.h1>
            <motion.p
              variants={up}
              className="mt-8 max-w-lg text-lg leading-relaxed"
              style={{ color: "rgba(255,255,255,0.38)" }}
            >
              Full-funnel growth marketing across paid, organic and social. We build the acquisition
              engine that fills your pipeline with the right customers at the right cost.
            </motion.p>
            <motion.div variants={up} className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-14 items-center gap-3 rounded-full px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:opacity-90"
                style={{ background: RED }}
              >
                Start growing <span>→</span>
              </Link>
              <Link
                href="/work"
                className="inline-flex h-14 items-center gap-3 rounded-full border border-white/20 px-8 text-sm font-bold uppercase tracking-wider text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                See our results
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }} ref={statsRef}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-x divide-y lg:grid-cols-4 lg:divide-y-0" style={{ borderColor: BORDER }}>
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={statsIv ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
                className="px-6 py-10"
                style={{ borderColor: BORDER }}
              >
                <p className="font-black text-white" style={{ fontSize: "clamp(32px,4vw,52px)", lineHeight: 1 }}>
                  {s.value}
                </p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section style={{ background: BG2 }} ref={cardsRef}>
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={cardsIv ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-16"
          >
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: RED }}>
              Services
            </p>
            <h2 className="text-3xl font-bold uppercase text-white sm:text-4xl lg:text-5xl" style={{ maxWidth: 560 }}>
              WHAT WE DO
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>
              Four interconnected disciplines that work together to grow your acquisition engine.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-px border-l border-t md:grid-cols-2" style={{ borderColor: BORDER }}>
            {services.map((svc, i) => (
              <motion.div
                key={svc.index}
                initial={{ opacity: 0, y: 24 }}
                animate={cardsIv ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: EASE }}
                className="group border-b border-r p-10"
                style={{ borderColor: BORDER }}
              >
                <p
                  className="mb-5 font-black tabular-nums"
                  style={{ fontSize: "clamp(40px,5vw,72px)", lineHeight: 1, color: "rgba(255,255,255,0.04)" }}
                >
                  {svc.index}
                </p>
                <h3 className="text-xl font-bold uppercase leading-tight text-white sm:text-2xl">
                  {svc.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {svc.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ borderColor: BORDER, color: "rgba(255,255,255,0.3)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={svc.href}
                  className="mt-7 inline-flex h-11 items-center gap-2 rounded-full border px-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#ed2830] hover:text-[#ed2830] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ed2830]"
                  style={{ borderColor: "rgba(255,255,255,0.15)" }}
                >
                  Explore <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: `1px solid ${BORDER}` }}>
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-bold uppercase text-white sm:text-3xl">
                Ready to fill your pipeline?
              </p>
              <p className="mt-2 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                Let&apos;s build the acquisition engine your business deserves.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-14 shrink-0 items-center gap-3 rounded-full px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ed2830]"
              style={{ background: RED }}
            >
              Get a growth plan <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
