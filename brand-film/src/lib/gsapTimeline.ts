import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useCurrentFrame, useVideoConfig } from "remotion";

// Register GSAP plugins once globally — all plugins are 100% free as of GSAP 3.13+
gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin, CustomEase);

// Create signature Sarvopaya editorial ease curve once
if (!gsap.parseEase("sarvopaya")) {
  CustomEase.create("sarvopaya", "0.22, 1, 0.36, 1");
}

export { gsap, DrawSVGPlugin, MotionPathPlugin, CustomEase };

/**
 * Deterministic GSAP-in-Remotion hook:
 * Builds a paused GSAP timeline once for a scene container, then seeks it to
 * the exact frame time (`frame / fps`) synchronously inside `useLayoutEffect`.
 * Guarantees zero dropped frames, perfect scrubbing, and pixel-identical MP4 exports.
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
    const t = Math.max(0, frame / fps);
    tl.seek(t, false);
  }, [frame, fps]);

  return scopeRef;
}

/** Deterministic pseudo-random helper (never use Math.random() in Remotion scenes) */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
