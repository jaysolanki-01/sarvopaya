"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

// Scatter positions + each image's cycle duration (stagger via delay)
const gallery = [
  { src: "/images/work-kareliya.jpg",            w: 220, h: 150, top: "4%",  left: "3%",  r: -8  },
  { src: "/images/work-luniva-ig.jpg",            w: 180, h: 140, top: "24%", left: "6%",  r:  5  },
  { src: "/images/analytics/ga4-users.png",      w: 190, h: 120, top: "52%", left: "0%",  r: -4  },
  { src: "/images/work-stopnshop.jpg",            w: 200, h: 140, top: "72%", left: "4%",  r:  7  },
  { src: "/images/work-kaleenbaba.jpg",           w: 160, h: 120, top: "82%", left: "23%", r: -5  },
  { src: "/images/analytics/ga4-sessions.png",   w: 175, h: 110, top: "78%", left: "40%", r:  4  },
  { src: "/images/analytics/ga4-activity.png",   w: 185, h: 115, top: "76%", left: "60%", r: -6  },
  { src: "/images/work-kareliya-ig.jpg",          w: 170, h: 130, top: "65%", left: "77%", r:  8  },
  { src: "/images/sarvopaya-agency-preview.png",  w: 200, h: 135, top: "43%", left: "81%", r: -5  },
  { src: "/images/homepage-og.webp",              w: 230, h: 145, top: "10%", left: "71%", r:  6  },
  { src: "/images/work-stopnshop.jpg",            w: 155, h: 115, top: "4%",  left: "52%", r: -7  },
  { src: "/images/work-kaleenbaba.jpg",           w: 175, h: 130, top: "2%",  left: "29%", r:  5  },
];

// Each image cycles: tiny → full size → fade out → restart
// Total cycle = CYCLE_S. Images staggered evenly so stream is continuous.
const CYCLE_S = 5;

export default function VideoShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const width  = useTransform(scrollYProgress, [0, 0.5, 1], ["90%", "100%", "90%"]);
  const radius = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, 32]);

  return (
    <section ref={sectionRef} className="w-full bg-white pt-12 pb-8 sm:pt-16 sm:pb-10">
      <motion.div
        style={{ width, borderRadius: radius }}
        className="relative mx-auto aspect-video overflow-hidden bg-black"
      >
        {/* Grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Vignette — keeps centre clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 52% 52% at 50% 50%, transparent 20%, rgba(0,0,0,0.80) 100%)",
          }}
        />

        {/* Accent glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 65%, rgba(237,40,48,0.07) 0%, transparent 58%)",
          }}
        />

        {/* ── Far-to-close floating images ─────────────────────────────── */}
        {gallery.map((img, i) => {
          const delay = (i / gallery.length) * CYCLE_S;
          return (
            <motion.div
              key={i}
              className="absolute overflow-hidden rounded-xl"
              style={{
                top: img.top,
                left: img.left,
                width: img.w,
                rotate: img.r,
                transformOrigin: "center center",
                zIndex: 2,
                // hardware-accelerate
                willChange: "transform, opacity",
              }}
              animate={{
                scale:   [0.05, 0.4,  0.85, 1.3,  1.8 ],
                opacity: [0,    0.75, 0.80, 0.55, 0   ],
              }}
              transition={{
                duration: CYCLE_S,
                repeat: Infinity,
                delay,
                ease: "easeIn",
                // keep them in sync after first cycle
                repeatDelay: 0,
              }}
            >
              <Image
                src={img.src}
                alt=""
                width={img.w}
                height={img.h}
                className="block w-full object-cover"
              />
            </motion.div>
          );
        })}

        {/* ── Centre label ─────────────────────────────────────────────── */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 text-center">
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.18, 0, 0.18] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="absolute h-20 w-20 rounded-full bg-accent"
            />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-white/8 backdrop-blur-sm sm:h-20 sm:w-20">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-6 w-6 translate-x-0.5 text-white/50 sm:h-7 sm:w-7"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/30">
              Coming Soon
            </p>
            <h3 className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight text-white/80 sm:text-5xl lg:text-6xl">
              Sarvopaya Showreel
            </h3>
            <p className="mt-2 text-sm text-white/30">2025</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
