"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

// ─── Palette ───────────────────────────────────────────────────────────────
const C = {
  bg: "#F4F1EA",
  blue: "#315BFF",
  navy: "#101426",
  lime: "#D5FF36",
  silver: "#C9CDD5",
  charcoal: "#202020",
  white: "#FFFFFF",
};

// ─── Types ──────────────────────────────────────────────────────────────────
interface GalleryItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  media_type: string;
  link_url: string | null;
  is_featured: boolean;
  sort_order: number;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  goals: string;
  budget: string;
}

// ─── Data ───────────────────────────────────────────────────────────────────
const SERVICES = [
  { n: "01", title: "Brand Film & Launch Video", desc: "Cinematic launch narratives that command attention on the CES floor and beyond." },
  { n: "02", title: "Product Demo Experience", desc: "Interactive, story-driven demos that make your technology feel inevitable." },
  { n: "03", title: "Visual Identity System", desc: "Full brand identity: logo, typography, color system, and guidelines built for CES and beyond." },
  { n: "04", title: "Booth Experience Design", desc: "Spatial design and motion direction that stops foot traffic and starts conversations." },
  { n: "05", title: "Print & Event Collateral", desc: "Brochures, signage, one-sheets, and display graphics that command attention on the show floor." },
  { n: "06", title: "Social Media Creatives", desc: "Launch content, story templates, and motion cuts that carry your CES story across every platform." },
];

const STATS = [
  { value: "3,200+", label: "Exhibiting Companies" },
  { value: "170+", label: "Countries Represented" },
  { value: "132,000+", label: "Annual Attendees" },
  { value: "$500B+", label: "In Deals Influenced" },
];

const WHY = [
  {
    icon: "◈",
    title: "Design-Led Thinking",
    desc: "Every asset serves both brand clarity and audience impact. No compromise between beautiful and effective.",
  },
  {
    icon: "◉",
    title: "Built for the CES Pace",
    desc: "Our studio is designed for tight show deadlines. Fast turnarounds, zero quality tradeoffs, every time.",
  },
  {
    icon: "◇",
    title: "End-to-End Delivery",
    desc: "One studio from first brief to final deliverable. No handoffs, no gaps, no dropped balls.",
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
function useCesMono() {
  return "var(--font-ces-mono), 'IBM Plex Mono', monospace";
}

function MonoLabel({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const mono = useCesMono();
  return (
    <span
      className={`text-xs tracking-widest uppercase ${className}`}
      style={{ fontFamily: mono, ...style }}
    >
      {children}
    </span>
  );
}

function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

// ─── Nav ────────────────────────────────────────────────────────────────────
function CampaignNav() {
  const scrolled = useScrolled();
  const mono = useCesMono();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(16,20,38,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,205,213,0.12)" : "none",
      }}
    >
      <a href="/ces-2027" className="flex items-center gap-2 group">
        <span
          className="text-sm font-bold tracking-wider text-white"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          SARVOPAYA
        </span>
        <span style={{ color: C.silver, fontFamily: mono, fontSize: "0.7rem" }}>× CES&apos;27</span>
      </a>

      <div className="flex items-center gap-5">
        <a
          href="#contact"
          className="hidden md:inline-block text-sm font-medium transition-colors"
          style={{ color: C.silver, fontFamily: "Inter, sans-serif" }}
          onMouseEnter={e => ((e.target as HTMLElement).style.color = "#fff")}
          onMouseLeave={e => ((e.target as HTMLElement).style.color = C.silver)}
        >
          Contact
        </a>
        <a
          href="#contact"
          className="inline-block px-5 py-2.5 text-sm font-bold rounded-sm transition-all duration-200"
          style={{
            background: C.lime,
            color: C.navy,
            fontFamily: "Space Grotesk, sans-serif",
            letterSpacing: "0.01em",
          }}
        >
          Get the Brief
        </a>
      </div>
    </nav>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const mono = useCesMono();

  const headline = [
    { text: "Your Creative", color: C.white },
    { text: "Partner for", color: C.white },
    { text: "CES 2027.", color: C.lime },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: C.navy }}
    >
      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.045,
          zIndex: 1,
        }}
      />

      {/* Decorative "2027" */}
      <div
        className="absolute bottom-0 right-0 leading-none pointer-events-none select-none"
        style={{
          fontSize: "clamp(120px, 24vw, 400px)",
          fontFamily: "Space Grotesk, sans-serif",
          fontWeight: 700,
          color: "rgba(255,255,255,0.03)",
          lineHeight: 0.85,
          zIndex: 1,
        }}
      >
        2027
      </div>

      {/* Coordinates */}
      <div
        className="absolute top-24 right-10 text-right pointer-events-none"
        style={{ color: "rgba(201,205,213,0.3)", fontFamily: mono, fontSize: "0.65rem" }}
      >
        <div>36.1699° N</div>
        <div>115.1398° W</div>
        <div className="mt-1">JAN 6–9, 2027 · LAS VEGAS</div>
      </div>

      {/* Blue accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: `linear-gradient(to bottom, transparent, ${C.blue}, transparent)`, opacity: 0.6 }}
      />

      <motion.div
        className="relative z-10 px-6 md:px-16 lg:px-24 max-w-[1400px] mx-auto w-full pt-28 pb-24"
        style={{ y, opacity }}
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 md:mb-12"
        >
          <MonoLabel className="inline-flex items-center gap-3" style={{ color: C.lime } as React.CSSProperties}>
            <span className="inline-block w-8 h-px bg-current" />
            Campaign 2027
          </MonoLabel>
        </motion.div>

        {/* Headline */}
        <div>
          {headline.map((line, wi) => (
            <div key={wi} className="overflow-hidden">
              <motion.h1
                className="block font-bold"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontSize: "clamp(44px, 8vw, 130px)",
                  color: line.color,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.0,
                }}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.3 + wi * 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                {line.text}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Subline */}
        <motion.p
          className="mt-8 md:mt-10 max-w-lg"
          style={{ color: C.silver, fontFamily: mono, fontSize: "0.85rem", lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: "easeOut" }}
        >
          Booth design, brand films, creative identity, delivered.
        </motion.p>

        {/* CTA row */}
        <motion.div
          className="mt-12 flex flex-wrap gap-4 items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: "easeOut" }}
        >
          <a
            href="#contact"
            className="inline-block px-8 py-4 font-bold text-sm rounded-sm transition-all duration-200 hover:scale-[1.02]"
            style={{
              background: C.lime,
              color: C.navy,
              fontFamily: "Space Grotesk, sans-serif",
              letterSpacing: "0.01em",
            }}
          >
            Start the Conversation
          </a>
          <a
            href="#gallery"
            className="inline-block px-8 py-4 text-sm font-medium rounded-sm border transition-all duration-200"
            style={{
              borderColor: "rgba(201,205,213,0.25)",
              color: C.silver,
              fontFamily: "Inter, sans-serif",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(255,255,255,0.4)";
              el.style.color = "#fff";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(201,205,213,0.25)";
              el.style.color = C.silver;
            }}
          >
            See Our Work
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <MonoLabel style={{ color: C.silver, fontSize: "0.6rem" } as React.CSSProperties}>Scroll</MonoLabel>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-transparent to-current"
          style={{ color: C.silver }}
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

// ─── Manifesto ──────────────────────────────────────────────────────────────
function ManifestoSection() {
  const mono = useCesMono();
  return (
    <section style={{ background: C.bg }} className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24 items-start">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-x-6 gap-y-10" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
            {STATS.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{ minWidth: 0 }}
              >
                <div
                  className="font-bold mb-1 leading-none"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: C.navy,
                    fontSize: "clamp(1rem, 7vw, 3.75rem)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.value}
                </div>
                <MonoLabel style={{ color: "rgba(16,20,38,0.45)" } as React.CSSProperties}>{s.label}</MonoLabel>
              </motion.div>
            ))}
          </div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <MonoLabel className="mb-6 block" style={{ color: C.blue } as React.CSSProperties}>
              Manifesto
            </MonoLabel>
            <p
              className="text-2xl md:text-3xl font-bold leading-tight mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}
            >
              CES is the most watched stage in technology. Every January, 132,000 decision-makers convene in Las Vegas to decide what the next year looks like.
            </p>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "rgba(16,20,38,0.65)", fontFamily: "Inter, sans-serif" }}
            >
              Your competitors will show up with a booth and a press release. The brands that break through arrive with a creative system: a story that starts before the doors open and continues long after they close.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "rgba(16,20,38,0.65)", fontFamily: "Inter, sans-serif" }}
            >
              Sarvopaya builds that system. From brand films to booth identity to social creatives, we design every touchpoint of a CES moment.
            </p>
            <div className="mt-10 h-px" style={{ background: `linear-gradient(to right, ${C.blue}, transparent)` }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ─────────────────────────────────────────────────────────────────
const FILTERS = ["All", "Design", "Video", "Motion", "Image"] as const;
type Filter = typeof FILTERS[number];

const PLACEHOLDER_GRADIENTS = [
  { bg: "linear-gradient(135deg, #315BFF 0%, #101426 100%)", span: "col-span-1 row-span-2" },
  { bg: "linear-gradient(135deg, #D5FF36 0%, #315BFF 100%)", span: "col-span-1 row-span-1" },
  { bg: "linear-gradient(135deg, #202020 0%, #315BFF 100%)", span: "col-span-1 row-span-1" },
  { bg: "linear-gradient(135deg, #101426 0%, #D5FF36 60%, #315BFF 100%)", span: "col-span-2 row-span-1" },
  { bg: "linear-gradient(135deg, #315BFF 0%, #202020 100%)", span: "col-span-1 row-span-1" },
  { bg: "linear-gradient(135deg, #D5FF36 0%, #101426 100%)", span: "col-span-1 row-span-1" },
];

function GallerySection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const mono = useCesMono();

  useEffect(() => {
    async function fetchGallery() {
      setLoading(true);
      try {
        const { supabase: sb } = await import("@/lib/supabase");
        if (!sb) { setLoading(false); return; }
        const { data } = await sb
          .from("ces2027_gallery")
          .select("*")
          .order("sort_order", { ascending: true });
        setItems((data as GalleryItem[]) ?? []);
      } catch {
        // silent fail — show placeholder
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  const filtered = filter === "All"
    ? items
    : items.filter(i => i.media_type.toLowerCase() === filter.toLowerCase());

  const hasItems = filtered.length > 0;

  return (
    <section id="gallery" style={{ background: C.charcoal }} className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <MonoLabel className="mb-4 block" style={{ color: C.lime } as React.CSSProperties}>
              Creative Playground
            </MonoLabel>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: C.white }}
            >
              Work that earns<br />the room.
            </h2>
          </div>
          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-4 py-2 text-xs rounded-sm border transition-all duration-200"
                style={{
                  fontFamily: mono,
                  letterSpacing: "0.08em",
                  borderColor: filter === f ? C.lime : "rgba(201,205,213,0.2)",
                  color: filter === f ? C.navy : C.silver,
                  background: filter === f ? C.lime : "transparent",
                }}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ gridAutoRows: "240px" }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-sm animate-pulse" style={{ background: "rgba(255,255,255,0.05)" }} />
            ))}
          </div>
        ) : hasItems ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ gridAutoRows: "280px" }}>
            {filtered.map(item => (
              <motion.div
                key={item.id}
                className="relative overflow-hidden rounded-sm group cursor-pointer"
                style={{ gridRow: item.is_featured ? "span 2" : "span 1" }}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to top, rgba(16,20,38,0.95) 0%, transparent 60%)" }}
                >
                  <MonoLabel style={{ color: C.lime, marginBottom: "4px" } as React.CSSProperties}>
                    {item.media_type.toUpperCase()}
                  </MonoLabel>
                  <p className="text-white font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-sm mt-1" style={{ color: C.silver, fontFamily: "Inter, sans-serif" }}>
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Placeholder grid */
          <div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4" style={{ gridAutoRows: "280px" }}>
              {PLACEHOLDER_GRADIENTS.map((g, i) => (
                <div
                  key={i}
                  className="rounded-sm relative overflow-hidden"
                  style={{ background: g.bg }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MonoLabel style={{ color: "rgba(255,255,255,0.15)" } as React.CSSProperties}>
                      COMING SOON
                    </MonoLabel>
                  </div>
                </div>
              ))}
            </div>
            <p
              className="text-center mt-10 text-sm"
              style={{ color: "rgba(201,205,213,0.5)", fontFamily: mono }}
            >
              Portfolio work loading. Check back soon or{" "}
              <a href="#contact" style={{ color: C.lime }}>
                get in touch
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────
function ServiceCard({ s, i }: { s: typeof SERVICES[0]; i: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className="p-8 md:p-10 relative overflow-hidden cursor-default"
      style={{ background: hovered ? C.navy : C.bg, transition: "background 0.3s ease" }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <MonoLabel
        className="mb-5 block"
        style={{ color: hovered ? C.lime : C.blue, transition: "color 0.3s ease" }}
      >
        {s.n}
      </MonoLabel>
      <h3
        className="text-xl font-bold mb-3"
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          color: hovered ? C.white : C.navy,
          transition: "color 0.3s ease",
        }}
      >
        {s.title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{
          color: hovered ? C.silver : "rgba(16,20,38,0.6)",
          fontFamily: "Inter, sans-serif",
          transition: "color 0.3s ease",
        }}
      >
        {s.desc}
      </p>
      <div
        className="mt-6 h-px"
        style={{
          background: C.lime,
          width: hovered ? "4rem" : "2rem",
          transition: "width 0.5s ease",
        }}
      />
    </motion.div>
  );
}

function ServicesSection() {
  const mono = useCesMono();
  return (
    <section style={{ background: C.bg }} className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <MonoLabel className="mb-5 block" style={{ color: C.blue } as React.CSSProperties}>
            For CES 2027
          </MonoLabel>
          <h2
            className="text-4xl md:text-6xl font-bold leading-tight max-w-2xl"
            style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}
          >
            Every piece of your CES moment.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(16,20,38,0.12)" }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={i} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Sarvopaya ──────────────────────────────────────────────────────────
function WhySection() {
  const mono = useCesMono();
  return (
    <section style={{ background: C.navy }} className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <MonoLabel className="mb-5 block" style={{ color: C.lime } as React.CSSProperties}>
            Why Sarvopaya
          </MonoLabel>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight max-w-xl"
            style={{ fontFamily: "Space Grotesk, sans-serif", color: C.white }}
          >
            One studio. The whole arc.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-20">
          {WHY.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <div
                className="text-3xl mb-6"
                style={{ color: C.lime }}
              >
                {w.icon}
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "Space Grotesk, sans-serif", color: C.white }}
              >
                {w.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(201,205,213,0.65)", fontFamily: "Inter, sans-serif" }}
              >
                {w.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-l-2 pl-8"
          style={{ borderColor: C.lime }}
        >
          <p
            className="text-2xl md:text-3xl font-bold leading-snug mb-4 max-w-2xl"
            style={{ fontFamily: "Space Grotesk, sans-serif", color: C.white }}
          >
            "Sarvopaya built our entire CES content system in three weeks. The campaign ran through CES and kept generating inbound for months."
          </p>
          <MonoLabel style={{ color: C.silver } as React.CSSProperties}>
            Director of Marketing, Series-B Technology Brand
          </MonoLabel>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────
const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $30,000",
  "$30,000+",
  "Not sure yet",
];

function ContactSection() {
  const mono = useCesMono();
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    goals: "",
    budget: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [loadedAt] = useState(() => String(Date.now()));

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/ces-2027/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, _t: loadedAt }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const inputStyle: React.CSSProperties = {
    background: "rgba(16,20,38,0.04)",
    border: "1px solid rgba(16,20,38,0.15)",
    borderRadius: "2px",
    padding: "14px 16px",
    width: "100%",
    fontSize: "0.95rem",
    fontFamily: "Inter, sans-serif",
    color: C.navy,
    outline: "none",
  };

  return (
    <section id="contact" style={{ background: C.bg }} className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-16 md:gap-24 items-start">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <MonoLabel className="mb-6 block" style={{ color: C.blue } as React.CSSProperties}>
              Start the conversation
            </MonoLabel>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}
            >
              Let&apos;s make CES 2027 unforgettable.
            </h2>
            <p
              className="text-lg leading-relaxed mb-10"
              style={{ color: "rgba(16,20,38,0.6)", fontFamily: "Inter, sans-serif" }}
            >
              Tell us about your brand, your goals, and what CES means for you. We&apos;ll come back with a creative brief and a clear plan.
            </p>
            <div className="space-y-5">
              {[
                { icon: "→", text: "Response within 24 hours" },
                { icon: "→", text: "Free strategic brief included" },
                { icon: "→", text: "No lock-in, no retainer to start" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span style={{ color: C.blue, fontFamily: mono, fontSize: "1rem" }}>{item.icon}</span>
                  <span style={{ color: "rgba(16,20,38,0.65)", fontFamily: "Inter, sans-serif", fontSize: "0.95rem" }}>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-14 pt-10 border-t" style={{ borderColor: "rgba(16,20,38,0.1)" }}>
              <MonoLabel className="block mb-2" style={{ color: "rgba(16,20,38,0.4)" } as React.CSSProperties}>
                Direct contact
              </MonoLabel>
              <a
                href="mailto:jay@sarvopaya.com"
                className="text-lg font-medium"
                style={{ color: C.navy, fontFamily: "Space Grotesk, sans-serif" }}
              >
                jay@sarvopaya.com
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20 px-10 rounded-sm border"
                  style={{ borderColor: "rgba(16,20,38,0.1)", background: "rgba(16,20,38,0.03)" }}
                >
                  <div className="text-5xl mb-6" style={{ color: C.blue }}>◈</div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: "Space Grotesk, sans-serif", color: C.navy }}
                  >
                    Brief received.
                  </h3>
                  <p style={{ color: "rgba(16,20,38,0.6)", fontFamily: "Inter, sans-serif" }}>
                    We&apos;ll be in touch within 24 hours with a strategic plan for your CES moment.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Bot protection: honeypot */}
                  <input type="text" name="_hp" aria-hidden="true" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none", height: 0 }} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block mb-1.5">
                        <MonoLabel style={{ color: "rgba(16,20,38,0.5)" } as React.CSSProperties}>Name *</MonoLabel>
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = C.blue)}
                        onBlur={e => (e.target.style.borderColor = "rgba(16,20,38,0.15)")}
                      />
                    </div>
                    <div>
                      <label className="block mb-1.5">
                        <MonoLabel style={{ color: "rgba(16,20,38,0.5)" } as React.CSSProperties}>Company</MonoLabel>
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Brand or company"
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = C.blue)}
                        onBlur={e => (e.target.style.borderColor = "rgba(16,20,38,0.15)")}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block mb-1.5">
                        <MonoLabel style={{ color: "rgba(16,20,38,0.5)" } as React.CSSProperties}>Email *</MonoLabel>
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@company.com"
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = C.blue)}
                        onBlur={e => (e.target.style.borderColor = "rgba(16,20,38,0.15)")}
                      />
                    </div>
                    <div>
                      <label className="block mb-1.5">
                        <MonoLabel style={{ color: "rgba(16,20,38,0.5)" } as React.CSSProperties}>Phone</MonoLabel>
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 000 000 0000"
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = C.blue)}
                        onBlur={e => (e.target.style.borderColor = "rgba(16,20,38,0.15)")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1.5">
                      <MonoLabel style={{ color: "rgba(16,20,38,0.5)" } as React.CSSProperties}>CES Goals</MonoLabel>
                    </label>
                    <textarea
                      name="goals"
                      value={form.goals}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your brand, what you want to achieve at CES 2027, and any creative ideas you have in mind..."
                      style={{ ...inputStyle, resize: "none" }}
                      onFocus={e => (e.target.style.borderColor = C.blue)}
                      onBlur={e => (e.target.style.borderColor = "rgba(16,20,38,0.15)")}
                    />
                  </div>

                  <div>
                    <label className="block mb-1.5">
                      <MonoLabel style={{ color: "rgba(16,20,38,0.5)" } as React.CSSProperties}>Budget Range</MonoLabel>
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      <option value="">Select budget range</option>
                      {BUDGET_OPTIONS.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-600" style={{ fontFamily: "Inter, sans-serif" }}>
                      Something went wrong. Try emailing us directly at jay@sarvopaya.com
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-4 font-bold text-sm rounded-sm transition-all duration-200 hover:scale-[1.01] disabled:opacity-60"
                    style={{
                      background: C.navy,
                      color: C.white,
                      fontFamily: "Space Grotesk, sans-serif",
                      letterSpacing: "0.01em",
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = C.blue)}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = C.navy)}
                  >
                    {status === "sending" ? "Sending..." : "Send Brief →"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function CampaignFooter() {
  const mono = useCesMono();
  return (
    <footer style={{ background: C.navy }} className="py-14">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div
            className="text-lg font-bold tracking-wide mb-1"
            style={{ fontFamily: "Space Grotesk, sans-serif", color: C.white }}
          >
            SARVOPAYA
          </div>
          <p style={{ color: "rgba(201,205,213,0.5)", fontFamily: mono, fontSize: "0.7rem" }}>
            Design. Brand. CES 2027 Creative Partner.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 items-center">
          <a
            href="https://www.sarvopaya.com"
            className="text-sm transition-colors"
            style={{ color: "rgba(201,205,213,0.5)", fontFamily: "Inter, sans-serif" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = C.silver)}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(201,205,213,0.5)")}
          >
            sarvopaya.com
          </a>
          <a
            href="https://www.linkedin.com/company/sarvopaya/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors"
            style={{ color: "rgba(201,205,213,0.5)", fontFamily: "Inter, sans-serif" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = C.silver)}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(201,205,213,0.5)")}
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/sarvopaya/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors"
            style={{ color: "rgba(201,205,213,0.5)", fontFamily: "Inter, sans-serif" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = C.silver)}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(201,205,213,0.5)")}
          >
            Instagram
          </a>
          <a
            href="https://twitter.com/sarvopaya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors"
            style={{ color: "rgba(201,205,213,0.5)", fontFamily: "Inter, sans-serif" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = C.silver)}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(201,205,213,0.5)")}
          >
            Twitter / X
          </a>
          <a
            href="/privacy-policy"
            className="text-sm transition-colors"
            style={{ color: "rgba(201,205,213,0.5)", fontFamily: "Inter, sans-serif" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.color = C.silver)}
            onMouseLeave={e => ((e.target as HTMLElement).style.color = "rgba(201,205,213,0.5)")}
          >
            Privacy
          </a>
        </div>

        <div style={{ color: "rgba(201,205,213,0.3)", fontFamily: mono, fontSize: "0.65rem" }}>
          © {new Date().getFullYear()} Sarvopaya Private Limited
        </div>
      </div>
    </footer>
  );
}

// ─── Before & After Section ──────────────────────────────────────────────────
const PHASES = [
  {
    phase: "BEFORE",
    num: "01",
    tag: "Final Push · Jan 6, 2027",
    tagColor: C.blue,
    headline: "The show is won before doors open.",
    insight: "87% of CES attendees research exhibitors in advance. If your brand isn't memorable on the show floor, in media, and in every touchpoint, you don't exist to them yet. The window to build that presence closes on January 6.",
    outcomes: [
      "Teaser film & brand identity locked",
      "Booth design & spatial direction finalized",
      "Motion assets & demo graphics completed",
      "Visual identity live across all touchpoints",
    ],
  },
  {
    phase: "AFTER",
    num: "02",
    tag: "Jan 9 Onwards · 6 Months",
    tagColor: "#FF6B35",
    headline: "Most brands go dark in 72 hours.",
    insight: "CES generates visibility that lasts days. Without a post-show creative system, your brand story fades the moment the lights go off. With the right creative output, one week in Las Vegas becomes six months of brand equity.",
    outcomes: [
      "Recap film & show highlights edited and delivered",
      "Social content repurposed across all platforms",
      "Print and digital assets adapted for post-show use",
      "Brand story extended across your next campaign",
    ],
  },
];

function BeforeAfterSection() {
  const mono = useCesMono();

  return (
    <section style={{ background: C.bg }} className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <MonoLabel style={{ color: C.blue }}>The CES Design Equation</MonoLabel>
          <div className="mt-5 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-bold leading-tight"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
                color: C.navy,
                letterSpacing: "-0.02em",
                maxWidth: "32ch",
              }}
            >
              Design is the difference<br />between noticed and ignored.
            </h2>
            <p
              className="max-w-xs text-sm leading-relaxed md:text-right"
              style={{ color: "rgba(16,20,38,0.5)", fontFamily: "Inter, sans-serif" }}
            >
              132,000 attendees. 3,200 exhibitors. The ones that break through don&apos;t just show up. They show up designed.
            </p>
          </div>
        </motion.div>

        {/* Phase rows — editorial, no comparison cards */}
        <div className="flex flex-col">
          {PHASES.map((p, i) => (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="mb-20 md:mb-28"
            >
              {/* Rule + phase bar */}
              <div
                className="flex items-center justify-between py-5 mb-10 md:mb-14"
                style={{ borderTop: `1.5px solid ${C.navy}` }}
              >
                <div className="flex items-center gap-5">
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontSize: "clamp(2rem, 4vw, 3.5rem)",
                      color: C.navy,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                    }}
                  >
                    {p.phase}
                  </span>
                  <span
                    className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                    style={{ background: p.tagColor, color: "#fff", fontFamily: mono, fontSize: "0.6rem" }}
                  >
                    {p.tag}
                  </span>
                </div>
                <span
                  style={{ color: "rgba(16,20,38,0.2)", fontFamily: mono, fontSize: "0.65rem" }}
                >
                  {p.num} / 02
                </span>
              </div>

              {/* Editorial 2-col: story left, outcomes right */}
              <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-20 items-start">
                {/* Left: headline + insight */}
                <div>
                  <h3
                    className="font-bold leading-tight mb-5"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)",
                      color: C.navy,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {p.headline}
                  </h3>
                  <p
                    style={{
                      color: "rgba(16,20,38,0.6)",
                      fontSize: "1rem",
                      lineHeight: 1.75,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {p.insight}
                  </p>
                  {/* Mobile tag */}
                  <span
                    className="sm:hidden inline-block mt-5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                    style={{ background: p.tagColor, color: "#fff", fontFamily: mono, fontSize: "0.6rem" }}
                  >
                    {p.tag}
                  </span>
                </div>

                {/* Right: numbered outcomes */}
                <div className="flex flex-col gap-0">
                  {p.outcomes.map((item, j) => (
                    <div
                      key={item}
                      className="flex items-start gap-5 py-5"
                      style={{ borderBottom: "1px solid rgba(16,20,38,0.08)" }}
                    >
                      <span
                        style={{
                          fontFamily: mono,
                          fontSize: "0.6rem",
                          color: p.tagColor,
                          fontWeight: 700,
                          flexShrink: 0,
                          marginTop: "4px",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {String(j + 1).padStart(2, "0")}
                      </span>
                      <span
                        style={{
                          fontFamily: "Space Grotesk, sans-serif",
                          fontWeight: 600,
                          fontSize: "1rem",
                          color: C.navy,
                          lineHeight: 1.4,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How Sarvopaya Helps */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: C.navy, border: `2px solid ${C.navy}` }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left copy */}
            <div className="p-10 md:p-14" style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}>
              <MonoLabel style={{ color: "rgba(255,255,255,0.4)" }}>How Sarvopaya Helps</MonoLabel>
              <h3
                className="mt-5 font-bold leading-tight"
                style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", color: C.white }}
              >
                One partner.<br />
                <span style={{ color: C.lime }}>The full arc.</span>
              </h3>
              <p className="mt-5 leading-relaxed" style={{ color: "rgba(201,205,213,0.7)", fontSize: "0.95rem" }}>
                From the first creative brief to the last post-show deliverable. No handoffs, no gaps, no dropped balls.
              </p>
              <a
                href="#contact"
                className="inline-block mt-8 px-7 py-3.5 rounded-sm font-bold text-sm transition-transform hover:scale-105"
                style={{ background: C.lime, color: C.navy, fontFamily: "Space Grotesk, sans-serif" }}
              >
                Start the Conversation →
              </a>
            </div>
            {/* Right: phase rows */}
            <div className="p-10 md:p-14 flex flex-col justify-center gap-5">
              {[
                { label: "Pre-Show", num: "01", items: "Brand identity · Teaser film · Booth design · Social creatives · Media kit" },
                { label: "At the Show", num: "02", items: "Booth experience · Live content · Demo direction · Social coverage" },
                { label: "Post-Show", num: "03", items: "Recap film · Social highlights · Print adaptations · Brand report" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-start gap-5 pb-5"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <span style={{ color: "rgba(201,205,213,0.2)", fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1.4rem", lineHeight: 1, flexShrink: 0 }}>
                    {row.num}
                  </span>
                  <div>
                    <div style={{ color: C.lime, fontFamily: mono, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>{row.label}</div>
                    <div style={{ color: "rgba(201,205,213,0.65)", fontSize: "0.84rem", lineHeight: 1.6 }}>{row.items}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────
const PACKAGES = [
  {
    id: "01",
    name: "Pre-CES Brand Presence",
    price: "$399",
    tagline: "Build anticipation before the event.",
    phase: "PRE-CES",
    phaseColor: C.blue,
    items: [
      "3 CES announcement creatives",
      "2 product showcase creatives",
      "2 countdown creatives",
      "2 LinkedIn promotional creatives",
      "3 Instagram story designs",
      "1 LinkedIn cover / banner",
    ],
    total: 13,
  },
  {
    id: "02",
    name: "CES Event Coverage",
    price: "$499",
    tagline: "Keep the brand active during CES.",
    phase: "DURING CES",
    phaseColor: "#FF6B35",
    items: [
      "3 event announcement creatives",
      "3 product demonstration creatives",
      "2 daily event highlights",
      "2 meeting / networking announcement creatives",
      "3 Instagram story templates",
      "2 LinkedIn updates",
    ],
    total: 15,
  },
  {
    id: "03",
    name: "Post-CES Brand Momentum",
    price: "$399",
    tagline: "Convert event attention into lasting brand value.",
    phase: "POST-CES",
    phaseColor: "#9B59B6",
    items: [
      "2 CES highlights creatives",
      "2 event recap creatives",
      "2 product innovation showcase creatives",
      "2 thank-you creatives",
      "2 partnership / networking announcement creatives",
      "2 LinkedIn thought-leadership graphics",
    ],
    total: 12,
  },
];

function PricingSection() {
  const mono = useCesMono();
  return (
    <section style={{ background: C.charcoal }} className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-6"
        >
          <MonoLabel style={{ color: C.lime }}>For CES Exhibitors Only</MonoLabel>
          <h2
            className="mt-4 font-bold leading-tight"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              color: C.white,
            }}
          >
            Suggested creative packages.
          </h2>
          <p className="mt-3 text-sm" style={{ color: "rgba(201,205,213,0.5)", fontFamily: mono }}>
            Proposed starting prices for CES exhibitors · Subject to scope
          </p>
        </motion.div>

        {/* Three packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="rounded-2xl flex flex-col"
              style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* Card top */}
              <div className="p-7 pb-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ background: pkg.phaseColor, color: "#fff", fontFamily: mono, fontSize: "0.65rem" }}
                  >
                    {pkg.phase}
                  </span>
                  <span style={{ color: "rgba(201,205,213,0.3)", fontFamily: mono, fontSize: "0.65rem" }}>
                    {pkg.id}
                  </span>
                </div>
                <h3
                  className="font-bold leading-tight mb-2"
                  style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "1.2rem", color: C.white }}
                >
                  {pkg.name}
                </h3>
                <p style={{ color: "rgba(201,205,213,0.55)", fontSize: "0.82rem", lineHeight: 1.5 }}>
                  {pkg.tagline}
                </p>
                <div className="mt-5">
                  <span
                    className="font-bold"
                    style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "2.4rem", color: C.lime }}
                  >
                    {pkg.price}
                  </span>
                  <span style={{ color: "rgba(201,205,213,0.4)", fontSize: "0.75rem", fontFamily: mono, marginLeft: "6px" }}>
                    starting
                  </span>
                </div>
              </div>

              {/* Deliverables */}
              <div className="p-7 flex-1 flex flex-col">
                <ul className="space-y-3 flex-1">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span style={{ color: C.lime, flexShrink: 0, fontSize: "0.7rem", marginTop: "4px" }}>✦</span>
                      <span style={{ color: "rgba(201,205,213,0.7)", fontSize: "0.82rem", lineHeight: 1.5 }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-6 pt-5 flex items-center justify-between"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <span style={{ color: "rgba(201,205,213,0.4)", fontFamily: mono, fontSize: "0.65rem" }}>TOTAL ASSETS</span>
                  <span style={{ color: C.white, fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
                    {pkg.total}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Complete Campaign card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 rounded-2xl overflow-hidden"
          style={{ background: C.blue }}
        >
          <div className="p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Left */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ background: C.lime, color: C.navy, fontFamily: mono, fontSize: "0.65rem" }}
                  >
                    Recommended
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: mono, fontSize: "0.65rem" }}>
                    One-time project · All three phases
                  </span>
                </div>
                <h3
                  className="font-bold leading-tight mb-3"
                  style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", color: C.white }}
                >
                  CES 2027 Complete Creative Campaign
                </h3>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                  All three campaign phases delivered as one cohesive creative system, from first teaser to final recap.
                </p>
                <div className="mt-6 flex items-end gap-3">
                  <span
                    className="font-bold"
                    style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "3rem", color: C.lime, lineHeight: 1 }}
                  >
                    $999
                  </span>
                  <div className="pb-1">
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", fontFamily: mono, textDecoration: "line-through" }}>
                      $1,297
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.72rem", fontFamily: mono }}>
                      Save $298 vs. individual
                    </div>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-block mt-7 px-7 py-3.5 rounded-sm font-bold text-sm transition-transform hover:scale-105"
                  style={{ background: C.lime, color: C.navy, fontFamily: "Space Grotesk, sans-serif" }}
                >
                  Get This Package →
                </a>
              </div>

              {/* Right: phase breakdown */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Pre-CES", assets: 13 },
                  { label: "During CES", assets: 15 },
                  { label: "Post-CES", assets: 12 },
                ].map((phase) => (
                  <div
                    key={phase.label}
                    className="rounded-xl p-5 text-center"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    <div
                      className="font-bold"
                      style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "2rem", color: C.white }}
                    >
                      {phase.assets}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontFamily: mono, fontSize: "0.65rem", marginTop: "4px" }}>
                      {phase.label}
                    </div>
                  </div>
                ))}
                <div
                  className="col-span-3 rounded-xl p-5 flex items-center justify-between"
                  style={{ background: "rgba(0,0,0,0.2)" }}
                >
                  <span style={{ color: "rgba(255,255,255,0.6)", fontFamily: mono, fontSize: "0.7rem" }}>TOTAL DELIVERABLES</span>
                  <span style={{ color: C.lime, fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1.4rem" }}>
                    40 assets
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function Ces2027Page() {
  return (
    <main style={{ fontFamily: "Inter, sans-serif" }}>
      <CampaignNav />
      <HeroSection />
      <ManifestoSection />
      <BeforeAfterSection />
      <GallerySection />
      <ServicesSection />
      <WhySection />
      <PricingSection />
      <ContactSection />
      <CampaignFooter />
    </main>
  );
}
