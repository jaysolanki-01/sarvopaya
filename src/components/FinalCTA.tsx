"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import { getCalApi } from "@calcom/embed-react";

const EASE = [0.16, 1, 0.3, 1] as const;
const CUP_SPRING = { stiffness: 100, damping: 20, mass: 0.4 };
const BTN_SPRING = { stiffness: 380, damping: 26, mass: 0.5 };

// ─── Coffee cup SVG ───────────────────────────────────────────────────────────
function CoffeeCupSVG() {
  return (
    <svg
      viewBox="0 0 260 300"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cta-cup-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b8b0a4" />
          <stop offset="18%" stopColor="#e8e4dc" />
          <stop offset="52%" stopColor="#f4f1eb" />
          <stop offset="82%" stopColor="#dedad2" />
          <stop offset="100%" stopColor="#aca49a" />
        </linearGradient>
        <radialGradient id="cta-cup-coffee" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#3a1800" />
          <stop offset="55%" stopColor="#250e00" />
          <stop offset="100%" stopColor="#140600" />
        </radialGradient>
        <linearGradient id="cta-cup-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ece8e0" />
          <stop offset="100%" stopColor="#cdc8be" />
        </linearGradient>
        <linearGradient id="cta-cup-handle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0dcd4" />
          <stop offset="100%" stopColor="#b8b2a8" />
        </linearGradient>
        <linearGradient id="cta-saucer-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8e4dc" />
          <stop offset="100%" stopColor="#c4bfb6" />
        </linearGradient>
        <radialGradient id="cta-saucer-well" cx="50%" cy="38%">
          <stop offset="0%" stopColor="#f0ece4" />
          <stop offset="100%" stopColor="#d0ccc4" />
        </radialGradient>
        <filter id="cta-cup-shadow" x="-20%" y="-10%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.45" />
        </filter>
        <filter id="cta-coffee-sheen">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>

      {/* Floor shadow */}
      <ellipse cx="130" cy="288" rx="62" ry="10" fill="rgba(0,0,0,0.28)" />

      {/* Saucer */}
      <ellipse cx="130" cy="272" rx="82" ry="14" fill="url(#cta-saucer-top)" />
      <ellipse cx="130" cy="270" rx="74" ry="10" fill="#dedad2" />
      <ellipse cx="130" cy="268" rx="54" ry="6" fill="url(#cta-saucer-well)" />

      {/* Cup body — trapezoid shape */}
      <path
        d="M74,106 Q68,200 86,228 L174,228 Q192,200 186,106 Z"
        fill="url(#cta-cup-body)"
        filter="url(#cta-cup-shadow)"
      />

      {/* Left inner shadow */}
      <path
        d="M74,106 Q70,155 74,200 L86,228 Q72,200 78,106 Z"
        fill="rgba(0,0,0,0.07)"
      />
      {/* Right inner shadow */}
      <path
        d="M186,106 Q190,155 186,200 L174,228 Q188,200 182,106 Z"
        fill="rgba(0,0,0,0.05)"
      />

      {/* Coffee surface */}
      <ellipse cx="130" cy="118" rx="46" ry="11" fill="url(#cta-cup-coffee)" />
      {/* Coffee sheen */}
      <ellipse
        cx="118"
        cy="114"
        rx="20"
        ry="5"
        fill="rgba(255,255,255,0.055)"
        filter="url(#cta-coffee-sheen)"
      />

      {/* Cup rim */}
      <ellipse cx="130" cy="106" rx="58" ry="13" fill="url(#cta-cup-rim)" />
      <ellipse cx="130" cy="104" rx="52" ry="10" fill="#eae6de" />
      {/* Rim highlight */}
      <ellipse cx="112" cy="101" rx="24" ry="5" fill="rgba(255,255,255,0.28)" />

      {/* Handle — outer stroke */}
      <path
        d="M186,142 Q224,142 224,172 Q224,202 186,202"
        fill="none"
        stroke="url(#cta-cup-handle)"
        strokeWidth="17"
        strokeLinecap="round"
      />
      {/* Handle highlight */}
      <path
        d="M186,142 Q220,142 220,172 Q220,199 186,202"
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Handle inner shadow */}
      <path
        d="M186,146 Q214,146 214,172 Q214,198 186,198"
        fill="none"
        stroke="rgba(0,0,0,0.08)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Subtle brand text on cup */}
      <text
        x="130"
        y="186"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="10"
        fill="rgba(90,70,54,0.35)"
        fontStyle="italic"
        letterSpacing="2.5"
      >
        sarvopaya
      </text>
    </svg>
  );
}

// ─── Steam wisps ──────────────────────────────────────────────────────────────
function SteamWisp({ delay }: { delay: number }) {
  return (
    <motion.div
      className="pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0, 0.55, 0.42, 0] }}
      transition={{
        duration: 2.8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.05, 0.25, 0.65, 1],
      }}
    >
      <motion.div
        animate={{ y: [-4, -52], scaleX: [1, 0.4, 0.15] }}
        transition={{
          duration: 2.8,
          delay,
          repeat: Infinity,
          ease: "easeOut",
          times: [0, 0.5, 1],
        }}
        style={{ transformOrigin: "bottom center" }}
      >
        <div
          style={{
            width: 3,
            height: 44,
            borderRadius: 10,
            background:
              "linear-gradient(to top, rgba(220,210,195,0.75) 0%, rgba(200,185,170,0.3) 60%, transparent 100%)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function CoffeeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 pb-8 sm:pb-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 cursor-pointer"
        style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(12px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Card */}
      <motion.div
        className="relative z-10 w-full max-w-md rounded-3xl overflow-hidden"
        style={{
          background: "#0e0e0e",
          border: "1px solid rgba(255,255,255,0.09)",
        }}
        initial={{ opacity: 0, y: 32, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.94 }}
        transition={{ duration: 0.38, ease: EASE }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/10 hover:text-white/80"
          aria-label="Close"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="px-7 pt-7 pb-5">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="text-lg leading-none">☕</span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">
              Let&apos;s connect
            </span>
          </div>
          <h2 className="text-[1.6rem] font-black leading-tight text-white">
            How would you like to meet?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/50">
            Pick what works best for you — no commitment required.
          </p>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-2.5 px-4 pb-5">
          {/* Book a meeting */}
          <motion.button
            data-cal-namespace="30min"
            data-cal-link="jaysolanki/30min"
            data-cal-config='{"layout":"month_view"}'
            className="group relative flex w-full items-center gap-4 rounded-2xl p-5 text-left"
            style={{
              background: "rgba(237,40,48,0.07)",
              border: "1px solid rgba(237,40,48,0.18)",
            }}
            whileHover={{
              background: "rgba(237,40,48,0.13)",
              borderColor: "rgba(237,40,48,0.38)",
            }}
            transition={{ duration: 0.18 }}
          >
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{ background: "rgba(237,40,48,0.12)" }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ed2830"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2.5" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white">Book a Meeting</div>
              <div className="mt-0.5 text-sm text-white/50">
                30-min strategy call — pick your slot
              </div>
            </div>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="shrink-0 transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.button>

          {/* Start a conversation */}
          <motion.div
            className="group relative flex w-full items-center gap-4 rounded-2xl p-5"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            whileHover={{
              background: "rgba(255,255,255,0.06)",
              borderColor: "rgba(255,255,255,0.14)",
            }}
            transition={{ duration: 0.18 }}
          >
            <Link
              href="/contact"
              onClick={onClose}
              className="absolute inset-0 rounded-2xl"
              aria-label="Start a conversation — go to contact page"
            />
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white">Start a Conversation</div>
              <div className="mt-0.5 text-sm text-white/50">
                Send a brief — reply within 24 hours
              </div>
            </div>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="shrink-0 transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.div>
        </div>

        <p className="pb-6 text-center text-xs text-white/22">
          No spam, no pressure. Just coffee. ☕
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── Magnetic button ──────────────────────────────────────────────────────────
function MagneticButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, BTN_SPRING);
  const sy = useSpring(my, BTN_SPRING);
  const prefersReduced = useReducedMotion();

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (prefersReduced || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
      my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
    },
    [mx, my, prefersReduced]
  );

  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy, background: "#ed2830" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className="group relative flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 text-sm font-bold uppercase tracking-widest text-white"
    >
      {/* Shimmer on hover */}
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)",
          x: "-100%",
        }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <span>Let&apos;s Talk</span>
      <motion.span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20"
        whileHover={{ rotate: -45 }}
        transition={{ duration: 0.28 }}
      >
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </motion.span>
    </motion.button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
const WORDS = ["LET'S", "MEET", "FOR", "COFFEE."];

export default function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, CUP_SPRING);
  const smy = useSpring(my, CUP_SPRING);

  const rotateY = useTransform(smx, [-1, 1], prefersReduced ? [0, 0] : [-16, 16]);
  const rotateX = useTransform(smy, [-1, 1], prefersReduced ? [0, 0] : [10, -10]);
  const tx = useTransform(smx, [-1, 1], prefersReduced ? [0, 0] : [-18, 18]);
  const ty = useTransform(smy, [-1, 1], prefersReduced ? [0, 0] : [-10, 10]);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReduced || !sectionRef.current) return;
      const r = sectionRef.current.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    },
    [mx, my, prefersReduced]
  );

  const onMouseLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative w-full overflow-hidden"
      style={{ background: "#080808", minHeight: "88vh" }}
    >
      {/* Radial accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 55% at 72% 50%, rgba(237,40,48,0.065) 0%, transparent 70%)",
        }}
      />

      {/* Subtle noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-12 px-6 py-24 lg:flex-row lg:gap-4 lg:px-14 lg:py-32 xl:py-40">
        {/* ─ Left: Typography + CTA ─ */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/40"
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "#ed2830" }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            Ready when you are
          </motion.div>

          {/* Headline — staggered words */}
          <div className="overflow-hidden">
            {WORDS.map((w, i) => (
              <div key={w} className="overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.78, delay: i * 0.09, ease: EASE }}
                  className="block font-black leading-[0.88] tracking-tight"
                  style={{
                    fontSize: "clamp(3.4rem,8.5vw,7.2rem)",
                    color: w === "COFFEE." ? "#ed2830" : "#ffffff",
                  }}
                >
                  {w}
                </motion.span>
              </div>
            ))}
          </div>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.38, ease: EASE }}
            className="mt-7 max-w-sm text-base leading-relaxed text-white/50 sm:text-lg"
          >
            No jargon, no vague retainers — just a straight conversation about
            where you are, where you want to be, and how we get you there.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            className="mt-10"
          >
            <MagneticButton onClick={() => setModalOpen(true)} />
          </motion.div>
        </div>

        {/* ─ Right: 3D Coffee cup ─ */}
        <div className="flex flex-1 items-center justify-center lg:justify-end">
          <motion.div
            style={{ x: tx, y: ty, perspective: 900 }}
            className="relative"
          >
            <motion.div
              style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
              className="relative w-56 h-60 sm:w-72 sm:h-80 md:w-80 md:h-[22rem]"
            >
              {/* Steam — positioned above coffee surface (top ~30%) */}
              {!prefersReduced && (
                <div className="absolute left-1/2 -translate-x-1/2 flex gap-6 pointer-events-none z-10"
                  style={{ top: "24%", bottom: "auto" }}>
                  <SteamWisp delay={0} />
                  <SteamWisp delay={0.75} />
                  <SteamWisp delay={1.5} />
                </div>
              )}

              {/* Cup */}
              <CoffeeCupSVG />

              {/* Red glow under cup */}
              <motion.div
                className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 h-14 w-44 rounded-full blur-3xl"
                style={{ background: "rgba(237,40,48,0.14)" }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && <CoffeeModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
