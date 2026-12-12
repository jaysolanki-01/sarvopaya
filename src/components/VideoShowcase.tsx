"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

// Each item: position (% from top-left), size, rotation, float params
const gallery = [
  // top-left cluster
  { src: "/images/work-kareliya.jpg",         w: 190, h: 130, top: "3%",  left: "2%",  r: -8,  floatY: 14, dur: 5.2, delay: 0    },
  { src: "/images/work-luniva-ig.jpg",         w: 145, h: 115, top: "24%", left: "6%",  r:  5,  floatY: 10, dur: 4.6, delay: 0.5  },
  // left-middle
  { src: "/images/analytics/ga4-users.png",   w: 165, h: 105, top: "50%", left: "0%",  r: -4,  floatY: 12, dur: 5.8, delay: 1.1  },
  // bottom-left
  { src: "/images/work-stopnshop.jpg",         w: 175, h: 125, top: "72%", left: "4%",  r:  7,  floatY: 9,  dur: 4.9, delay: 0.8  },
  { src: "/images/work-kaleenbaba.jpg",        w: 135, h: 100, top: "82%", left: "22%", r: -5,  floatY: 11, dur: 6.1, delay: 1.7  },
  // bottom-centre
  { src: "/images/analytics/ga4-sessions.png",w: 155, h: 98,  top: "78%", left: "40%", r:  4,  floatY: 13, dur: 5.4, delay: 2.0  },
  // bottom-right
  { src: "/images/analytics/ga4-activity.png",w: 162, h: 102, top: "76%", left: "60%", r: -6,  floatY: 10, dur: 4.7, delay: 1.3  },
  { src: "/images/work-kareliya-ig.jpg",       w: 148, h: 112, top: "65%", left: "77%", r:  8,  floatY: 14, dur: 5.0, delay: 0.6  },
  // right-middle
  { src: "/images/sarvopaya-agency-preview.png", w: 180, h: 122, top: "43%", left: "81%", r: -5, floatY: 11, dur: 5.6, delay: 0.3 },
  // top-right
  { src: "/images/homepage-og.webp",           w: 210, h: 132, top: "10%", left: "71%", r:  6,  floatY: 12, dur: 4.8, delay: 1.0  },
  // top-centre-right
  { src: "/images/work-stopnshop.jpg",         w: 134, h: 100, top: "4%",  left: "52%", r: -7,  floatY: 9,  dur: 6.3, delay: 1.9  },
  // top-centre-left
  { src: "/images/work-kaleenbaba.jpg",        w: 155, h: 112, top: "2%",  left: "29%", r:  5,  floatY: 13, dur: 5.1, delay: 2.3  },
];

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
        {/* Subtle grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Radial vignette so centre stays legible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 55% at 50% 50%, transparent 30%, rgba(0,0,0,0.72) 100%)",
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

        {/* ── Scattered floating gallery ───────────────────────────────── */}
        {gallery.map((img, i) => (
          <motion.div
            key={i}
            className="absolute overflow-hidden rounded-lg shadow-2xl"
            style={{
              top: img.top,
              left: img.left,
              width: img.w,
              rotate: img.r,
              transformOrigin: "center center",
              zIndex: 2,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0, 0.72, 0.65, 0.72],
              scale:   [0.8, 1, 1, 1],
              y:       [0, -img.floatY, 0, img.floatY * 0.6, 0],
            }}
            transition={{
              opacity: { duration: 1.2, delay: img.delay, ease: "easeOut" },
              scale:   { duration: 1.2, delay: img.delay, ease: "easeOut" },
              y: {
                duration: img.dur,
                repeat: Infinity,
                ease: "easeInOut",
                delay: img.delay + 1.2,
              },
            }}
          >
            <Image
              src={img.src}
              alt=""
              width={img.w}
              height={img.h}
              className="block w-full object-cover"
              style={{ display: "block" }}
            />
          </motion.div>
        ))}

        {/* ── Centre label ─────────────────────────────────────────────── */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 text-center">
          {/* Pulsing play ring */}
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
