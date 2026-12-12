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

export default function TrustedBy() {
  return (
    <section className="w-full bg-neutral-50 py-10 sm:py-14 border-y border-black/10 overflow-hidden">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center text-xs font-bold uppercase tracking-widest text-black/30 mb-10"
      >
        Trusted by 50+ brands across India and beyond
      </motion.p>

      <div className="relative overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex items-center w-max"
          style={{ gap: "6rem" }}
        >
          {[...logos, ...logos].map((logo, i) => (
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
  );
}
