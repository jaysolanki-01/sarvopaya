"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const logos = [
  { src: "/images/clients/urban-money.webp",         alt: "Urban Money" },
  { src: "/images/clients/luniva.webp",               alt: "Luniva" },
  { src: "/images/clients/kareliya.webp",             alt: "Kareliya" },
  { src: "/images/clients/shreedhar-spacecraft.webp", alt: "Shreedhar Spacecraft" },
  { src: "/images/clients/hkt-consultancy.webp",      alt: "HKT Consultancy" },
  { src: "/images/clients/capital-flux.webp",         alt: "Capital Flux" },
  { src: "/images/clients/jp-consultancy.webp",       alt: "JP Consultancy" },
  { src: "/images/clients/fair-print-solutions.webp", alt: "Fair Print Solutions" },
  { src: "/images/clients/kaleen-baba.webp",          alt: "Kaleen Baba" },
  { src: "/images/clients/sander-dickkopp.webp",      alt: "Sander Dickkopp" },
  { src: "/images/clients/raj-tandoor.webp",          alt: "Raj Tandoor" },
  { src: "/images/clients/thea.webp",                 alt: "Thea" },
  { src: "/images/clients/shreedhar-sales.webp",      alt: "Shreedhar Sales" },
];

const doubled = [...logos, ...logos, ...logos];

export default function TrustedBy() {
  return (
    <section className="w-full bg-neutral-50 py-14 sm:py-20 border-y border-black/10 overflow-hidden">
      <style>{`
        @keyframes marquee-rtl {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        .marquee-track {
          animation: marquee-rtl 28s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center text-xs font-bold uppercase tracking-widest text-black/30 mb-14"
      >
        Trusted by 50+ brands across India and beyond
      </motion.p>

      <div className="relative overflow-hidden">
        {/* fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-neutral-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-neutral-50 to-transparent" />

        <div className="marquee-track flex items-center" style={{ gap: "5rem", width: "max-content" }}>
          {doubled.map((logo, i) => (
            <div
              key={`${logo.alt}-${i}`}
              className="flex shrink-0 items-center justify-center opacity-40 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={260}
                height={110}
                className="h-16 w-auto object-contain sm:h-24"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
