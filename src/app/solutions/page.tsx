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

const solutions = [
  {
    index: "01",
    title: "Need More Leads?",
    desc: "Grow a consistent flow of qualified prospects through paid, organic and social channels built for your market.",
    href: "/solutions/need-more-leads",
    cta: "Show me how",
    tags: ["Meta Ads", "SEO", "Google Ads", "Lead Nurturing"],
  },
  {
    index: "02",
    title: "Need More Sales?",
    desc: "Convert more of the pipeline you already have. Stop losing deals to poor follow-up, weak pages and untracked drop-offs.",
    href: "/solutions/need-more-sales",
    cta: "Fix my conversions",
    tags: ["CRO", "Funnels", "Automation", "Landing Pages"],
  },
  {
    index: "03",
    title: "Launching a New Product?",
    desc: "Take your product to market with a clear positioning strategy, launch playbook and acquisition engine from day one.",
    href: "/solutions/launching-a-new-product",
    cta: "Plan my launch",
    tags: ["GTM Strategy", "Brand", "Paid Launch", "Content"],
  },
  {
    index: "04",
    title: "Need Better Operations?",
    desc: "Streamline your marketing and sales operations with AI automation, cleaner attribution and reporting that drives decisions.",
    href: "/solutions/need-better-operations",
    cta: "Optimise my ops",
    tags: ["AI & Automation", "Reporting", "Attribution", "CRM"],
  },
];

export default function SolutionsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroIv = useInView(heroRef, { once: true, amount: 0.3 });
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsIv = useInView(cardsRef, { once: true, amount: 0.1 });

  return (
    <div style={{ background: BG }} className="min-h-screen">
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "70svh", display: "flex", alignItems: "center" }}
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
              Solutions
            </motion.p>
            <motion.h1
              variants={up}
              className="font-bold uppercase text-white"
              style={{ fontSize: "clamp(48px,10vw,120px)", lineHeight: 0.9, letterSpacing: "-0.02em" }}
            >
              WHAT&apos;S YOUR<br />
              <span style={{ color: RED }}>CHALLENGE?</span>
            </motion.h1>
            <motion.p
              variants={up}
              className="mt-8 max-w-lg text-lg leading-relaxed"
              style={{ color: "rgba(255,255,255,0.38)" }}
            >
              Every growth challenge has a playbook. Pick the one that matches where you are
              right now — we&apos;ll show you exactly how we solve it.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Solution cards */}
      <section style={{ background: BG2, borderTop: `1px solid ${BORDER}` }} ref={cardsRef}>
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-px border-l border-t md:grid-cols-2" style={{ borderColor: BORDER }}>
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.index}
                initial={{ opacity: 0, y: 24 }}
                animate={cardsIv ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
                className="group relative border-b border-r p-10"
                style={{ borderColor: BORDER }}
              >
                <p
                  className="mb-5 font-black tabular-nums"
                  style={{ fontSize: "clamp(48px,6vw,80px)", lineHeight: 1, color: "rgba(255,255,255,0.04)" }}
                >
                  {sol.index}
                </p>
                <h2 className="text-2xl font-bold uppercase leading-tight text-white sm:text-3xl">
                  {sol.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {sol.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {sol.tags.map((tag) => (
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
                  href={sol.href}
                  className="mt-8 inline-flex h-12 items-center gap-3 rounded-full border px-6 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-[#ed2830] hover:text-[#ed2830] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ed2830]"
                  style={{ borderColor: "rgba(255,255,255,0.15)" }}
                >
                  {sol.cta} <span aria-hidden="true">→</span>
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
                Not sure which fits?
              </p>
              <p className="mt-2 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                Tell us where you are and we&apos;ll map the right path.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-14 shrink-0 items-center gap-3 rounded-full px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ed2830]"
              style={{ background: RED }}
            >
              Talk to us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
