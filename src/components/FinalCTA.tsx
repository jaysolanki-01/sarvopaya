"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { getCalApi } from "@calcom/embed-react";

const EASE = [0.16, 1, 0.3, 1] as const;
const BTN_SPRING = { stiffness: 380, damping: 26, mass: 0.5 };

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const wordVariant = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const headline = ["Be", "clear", "first."];
const marqueeWord = "CLARITY  •  ";

// ─── Modal ────────────────────────────────────────────────────────────────────
function CoffeeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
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
      <motion.div
        className="absolute inset-0 cursor-pointer"
        style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        className="relative z-10 w-full max-w-md rounded-3xl overflow-hidden"
        style={{ background: "#0e0e0e", border: "1px solid rgba(255,255,255,0.09)" }}
        initial={{ opacity: 0, y: 32, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.94 }}
        transition={{ duration: 0.38, ease: EASE }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/10 hover:text-white/80"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="px-7 pt-7 pb-5">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="text-lg leading-none">☕</span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/40">Let&apos;s connect</span>
          </div>
          <h2 className="text-[1.6rem] font-black leading-tight text-white">How would you like to meet?</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/50">Pick what works best for you.</p>
        </div>

        <div className="flex flex-col gap-2.5 px-4 pb-5">
          <motion.button
            data-cal-namespace="30min"
            data-cal-link="jaysolanki/30min"
            data-cal-config='{"layout":"month_view"}'
            className="group relative flex w-full items-center gap-4 rounded-2xl p-5 text-left"
            style={{ background: "rgba(237,40,48,0.07)", border: "1px solid rgba(237,40,48,0.18)" }}
            whileHover={{ background: "rgba(237,40,48,0.13)", borderColor: "rgba(237,40,48,0.38)" } as never}
            transition={{ duration: 0.18 }}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgba(237,40,48,0.12)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ed2830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2.5" /><path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white">Book a Meeting</div>
              <div className="mt-0.5 text-sm text-white/50">30-min strategy call — pick your slot</div>
            </div>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" strokeLinecap="round" className="shrink-0 transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.button>

          <motion.div
            className="group relative flex w-full items-center gap-4 rounded-2xl p-5"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
            whileHover={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.14)" } as never}
            transition={{ duration: 0.18 }}
          >
            <Link href="/contact" onClick={onClose} className="absolute inset-0 rounded-2xl" aria-label="Go to contact page" />
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgba(255,255,255,0.06)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white">Start a Conversation</div>
              <div className="mt-0.5 text-sm text-white/50">Send a brief — reply within 24 hours</div>
            </div>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" strokeLinecap="round" className="shrink-0 transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.div>
        </div>

        <p className="pb-6 text-center text-xs text-white/25">No spam, no pressure. Just coffee. ☕</p>
      </motion.div>
    </motion.div>
  );
}

// ─── Magnetic CTA button ──────────────────────────────────────────────────────
function CoffeeCTAButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, BTN_SPRING);
  const sy = useSpring(my, BTN_SPRING);
  const prefersReduced = useReducedMotion();

  const onMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  }, [mx, my, prefersReduced]);

  const onLeave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className="group relative flex items-center gap-3 overflow-hidden rounded-full border border-white px-7 py-4 text-sm font-bold uppercase tracking-widest text-white"
    >
      {/* Shimmer sweep */}
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)",
          x: "-100%",
        }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <span>LET&apos;S MEET FOR COFFEE</span>
      <span className="text-base leading-none">☕</span>
    </motion.button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function FinalCTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative w-full overflow-hidden bg-black py-14 sm:py-16">
      {/* Marquee background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap"
      >
        <div className="flex w-max animate-marquee items-center">
          {Array.from({ length: 8 }, (_, i) => (
            <span
              key={i}
              className="text-[140px] font-bold uppercase leading-none text-transparent sm:text-[200px]"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}
            >
              {marqueeWord}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/60"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Ready When You Are
        </motion.span>

        <motion.h2
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-x-4 text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          {headline.map((w, i) => (
            <motion.span key={i} variants={wordVariant} className={i === headline.length - 1 ? "text-accent" : ""}>
              {w}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/60"
        >
          No jargon, no vague retainers — just a straight conversation about
          where you are, where you want to be, and how we get you there.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
          className="relative mt-12 inline-flex items-center justify-center"
        >
          {/* Pulsing ring */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-white/40"
            animate={{ scale: [1, 1.28, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <CoffeeCTAButton onClick={() => setModalOpen(true)} />
        </motion.div>
      </div>

      <AnimatePresence>
        {modalOpen && <CoffeeModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
