"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const VIDEO_SRC = "/videos/sarvopaya-showreel.mp4";
const POSTER_SRC = "/images/showreel-poster.jpg";

export default function VideoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const width = useTransform(scrollYProgress, [0, 0.5, 1], ["90%", "100%", "90%"]);
  const radius = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, 32]);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = inlineVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = inlineVideoRef.current;
    if (!vid) return;
    const next = !vid.muted;
    vid.muted = next;
    setIsMuted(next);
    if (!next && vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    }
  }, []);

  const openModal = useCallback(() => {
    inlineVideoRef.current?.pause();
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    const vid = inlineVideoRef.current;
    if (vid && isPlaying) {
      vid.play().catch(() => {});
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    // Ensure modal video starts cleanly from the beginning with sound
    const mv = modalVideoRef.current;
    if (mv) {
      mv.currentTime = 0;
      mv.muted = false;
      mv.play().catch(() => {});
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, closeModal]);

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Sarvopaya Showreel"
        className="w-full bg-white pt-12 pb-8 sm:pt-16 sm:pb-10"
      >
        <motion.div
          style={{ width, borderRadius: radius }}
          onClick={openModal}
          role="button"
          tabIndex={0}
          aria-label="Watch Sarvopaya Showreel fullscreen with sound"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openModal();
            }
          }}
          className="group relative mx-auto aspect-video cursor-pointer overflow-hidden bg-[#090909] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
        >
          {/* Real V2 Brand Film looping seamlessly */}
          <video
            ref={inlineVideoRef}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
          />

          {/* Subtle bottom scrim ensuring legibility across light & dark film scenes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/75 via-black/30 to-transparent transition-opacity duration-300"
          />

          {/* Subtle top vignette for editorial polish */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent"
          />

          {/* Centre play trigger (subtle at rest, sharp on hover) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/40 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent sm:h-20 sm:w-20">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-6 w-6 translate-x-0.5 text-white sm:h-7 sm:w-7"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Bottom editorial caption & controls */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-4 sm:p-7 lg:p-9">
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.26em] text-white/75 sm:text-[11px]">
                <span className="inline-block h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                <span>Brand Film · 01:25</span>
              </div>
              <h3 className="mt-1.5 truncate font-heading text-xl font-bold uppercase tracking-tight text-white sm:text-3xl lg:text-4xl">
                Sarvopaya Showreel
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black sm:h-11 sm:w-11"
              >
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 translate-x-0.5" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black sm:h-11 sm:w-11"
              >
                {isMuted ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openModal();
                }}
                aria-label="Open showreel in fullscreen"
                className="hidden h-11 items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent sm:flex"
              >
                <span>Watch Full Film</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Cinema fullscreen modal with sound & full controls */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label="Sarvopaya Showreel full film player"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close showreel"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-accent hover:bg-accent sm:top-6 sm:right-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden bg-[#090909] ring-1 ring-white/15"
            >
              <video
                ref={modalVideoRef}
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                controls
                autoPlay
                playsInline
                className="block aspect-video w-full bg-[#090909]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
