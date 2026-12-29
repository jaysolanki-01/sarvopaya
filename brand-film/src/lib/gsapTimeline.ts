import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useCurrentFrame, useVideoConfig } from "remotion";

// Register GSAP plugins once globally — 100% free as of GSAP 3.13+
gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin, CustomEase);

// Studio-calibrated motion curves (zero cartoonish bounce)
if (!gsap.parseEase("sarvopaya")) {
  CustomEase.create("sarvopaya", "0.16, 1, 0.3, 1");
}
if (!gsap.parseEase("cinemaSnap")) {
  CustomEase.create("cinemaSnap", "0.76, 0, 0.24, 1");
}
if (!gsap.parseEase("cinemaWhip")) {
  CustomEase.create("cinemaWhip", "0.85, 0, 0.15, 1");
}
if (!gsap.parseEase("cinemaSettle")) {
  CustomEase.create("cinemaSettle", "0.12, 0.9, 0.22, 1");
}

export { gsap, DrawSVGPlugin, MotionPathPlugin, CustomEase };

/**
 * Deterministic GSAP-in-Remotion timeline hook.
 * Builds a paused timeline once inside gsap.context(), then seeks synchronously
 * to exact `frame / fps` every frame for flawless scrubbing and MP4 export.
 */
export function useSceneTimeline<T extends HTMLElement = HTMLDivElement>(
  build: (tl: gsap.core.Timeline, root: T) => void,
  deps: React.DependencyList = []
) {
  const scopeRef = useRef<T | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  useLayoutEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "sarvopaya" } });
      build(tl, el);
      tlRef.current = tl;
    }, el);

    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useLayoutEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    tl.seek(Math.max(0, frame / fps), false);
  }, [frame, fps]);

  return scopeRef;
}

/** Deterministic PRNG (never use Math.random inside Remotion renders) */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
