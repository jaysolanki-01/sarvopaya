"use client";

import { useEffect, useRef } from "react";

// Canvas logical size — CSS scales it to 100% width
const CW = 1400;
const CH = 280;
const ACCENT = "#ED2830";
const N_PETALS = 520;
const CYCLE_MS = 3400; // duration of each phase (dissolve or reform)

function ease(t: number) {
  // cubic in-out
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Deterministic PRNG so the layout is stable across renders
function makePrng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = Math.imul(s ^ (s >>> 15), s | 1);
    s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}

type Petal = {
  hx: number; hy: number;       // home (text) position
  dx: number; dy: number;       // dissolve displacement
  arc: number;                   // vertical sine arc while travelling
  rot0: number; rotD: number;   // initial rotation + change over cycle
  a: number; b: number;         // ellipse semi-major, semi-minor
  color: string;
};

export default function PetalLogo({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width  = CW;
    canvas.height = CH;

    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    if (!ctx) return;

    let animId = 0;

    async function init() {
      await document.fonts.ready;

      // — Sample text pixels —
      const fontSize = CH * 0.72;
      ctx.clearRect(0, 0, CW, CH);
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${fontSize}px 'Space Grotesk', sans-serif`;
      ctx.textAlign    = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Sarvopaya", CW / 2, CH / 2);

      const { data } = ctx.getImageData(0, 0, CW, CH);
      const pts: Array<[number, number]> = [];
      const step = 3;
      for (let y = 0; y < CH; y += step) {
        for (let x = 0; x < CW; x += step) {
          if (data[(y * CW + x) * 4 + 3] > 110) pts.push([x, y]);
        }
      }

      if (!pts.length) return; // font hasn't loaded yet — bail gracefully

      // — Build petals —
      const rand = makePrng(7);
      const petals: Petal[] = [];

      for (let i = 0; i < N_PETALS; i++) {
        const [hx, hy] = pts[Math.floor(rand() * pts.length)];
        const angle = rand() * Math.PI * 2;
        const dist  = 55 + rand() * 240;

        petals.push({
          hx, hy,
          dx:   Math.cos(angle) * dist,
          dy:   Math.sin(angle) * dist,
          arc:  (rand() - 0.5) * 90,
          rot0: rand() * Math.PI * 2,
          rotD: (rand() - 0.5) * Math.PI * 5,
          a:    1.8 + rand() * 4.5,
          b:    0.6 + rand() * 1.8,
          color: rand() > 0.38 ? "#ffffff" : ACCENT,
        });
      }

      // — Animate —
      let startTs = 0;

      function frame(ts: number) {
        if (!startTs) startTs = ts;
        const elapsed = (ts - startTs) % (CYCLE_MS * 2);
        const phase   = elapsed / CYCLE_MS; // 0–2

        // 0–1 → dissolve (t: 0→1), 1–2 → reform (t: 1→0)
        const t = phase < 1 ? ease(phase) : ease(2 - phase);

        ctx.clearRect(0, 0, CW, CH);

        // Ghost text — always visible, brighter when petals have scattered
        ctx.globalAlpha = 0.08 + t * 0.22;
        ctx.fillStyle = "#ffffff";
        ctx.font = `700 ${fontSize}px 'Space Grotesk', sans-serif`;
        ctx.textAlign    = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Sarvopaya", CW / 2, CH / 2);
        ctx.globalAlpha = 1;

        for (const p of petals) {
          const x   = p.hx + p.dx * t;
          const y   = p.hy + p.dy * t + p.arc * Math.sin(Math.PI * t);
          const rot = p.rot0 + p.rotD * t;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.a, p.b, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.restore();
        }

        animId = requestAnimationFrame(frame);
      }

      animId = requestAnimationFrame(frame);
    }

    init();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Sarvopaya"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
    />
  );
}
