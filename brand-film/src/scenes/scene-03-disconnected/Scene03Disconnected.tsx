import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import { GhostIndex, MonolithSlab } from "../../components/ArchitecturalForms/Monolith3D";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

type SlabSpec = {
  id: string;
  tag: string;
  title: string;
  x: number;
  y: number;
  rotY: number;
  rotX: number;
  phase: number;
};

const SLABS: SlabSpec[] = [
  { id: "social", tag: "CH // 01", title: "SOCIAL CONTENT", x: 300, y: 400, rotY: 18, rotX: 6, phase: 0.2 },
  { id: "ads", tag: "CH // 02", title: "PAID CAMPAIGNS", x: 2660, y: 360, rotY: -18, rotX: 5, phase: 1.4 },
  { id: "web", tag: "CH // 03", title: "WEBSITE", x: 180, y: 1180, rotY: 14, rotX: -6, phase: 2.3 },
  { id: "analytics", tag: "CH // 04", title: "ANALYTICS", x: 2740, y: 1160, rotY: -16, rotX: -5, phase: 3.1 },
  { id: "tech", tag: "CH // 05", title: "TECH STACK", x: 1520, y: 1380, rotY: 0, rotX: 12, phase: 4.0 },
];

/**
 * SCENE 03 — THE DISCONNECTED APPROACH (V2 Cinema Edition · 17–29s · 360f)
 * Five 3D obsidian telemetry slabs spin on independent, mismatched tempos.
 * Red laser tether attempts shoot out and snap cleanly short as chaos accelerates.
 */
export const Scene03Disconnected: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const speed = interpolate(frame, [0, 260, 360], [1, 1.8, 4.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camScale = interpolate(frame, [0, 300, 360], [0.96, 1.04, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(
      ".s3-slab",
      { opacity: 0, z: -400, scale: 0.85 },
      { opacity: 1, z: 0, scale: 1, duration: 0.85, stagger: 0.22, ease: "cinemaSnap" },
      0.2
    );

    // Tether beams shoot out, fail, retract, leave red break crosshairs
    tl.fromTo(".s3-beam", { drawSVG: "0%" }, { drawSVG: "52%", duration: 1.1, stagger: 0.2, ease: "cinemaWhip" }, 2.2);
    tl.to(".s3-beam", { drawSVG: "18%", opacity: 0.3, duration: 0.65, stagger: 0.14 }, 4.2);
    tl.fromTo(".s3-cut", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.15 }, 4.1);

    tl.to(".s3-beam", { drawSVG: "66%", opacity: 0.75, duration: 0.9, stagger: 0.18 }, 6.4);
    tl.to(".s3-beam", { drawSVG: "12%", opacity: 0.25, duration: 0.6, stagger: 0.12 }, 8.0);

    // Headline beat flip
    tl.fromTo(".s3-t1", { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "sarvopaya" }, 0.85);
    tl.to(".s3-t1", { y: -90, opacity: 0, duration: 0.4, ease: "cinemaWhip" }, 5.4);
    tl.fromTo(".s3-t2", { scale: 1.16, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "cinemaSnap" }, 5.75);
  }, []);

  return (
    <CinemaStage sceneCode="03" sceneTitle="THE DISCONNECTED APPROACH" globalStartSec={17} fadeInFrames={5} fadeOutFrames={5}>
      <div
        ref={scopeRef}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          perspective: 2200,
        }}
      >
        <GhostIndex size={1080} style={{ left: 1380, top: 460 }}>
          03
        </GhostIndex>

        {/* Fractured tether SVG layer */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <path className="s3-beam" d="M 1100 620 L 2660 580" stroke={COLORS.grey} strokeWidth={3.5} strokeDasharray="16 14" fill="none" />
          <path className="s3-beam" d="M 700 840 L 620 1180" stroke={COLORS.grey} strokeWidth={3.5} strokeDasharray="16 14" fill="none" />
          <path className="s3-beam" d="M 3040 800 L 3100 1160" stroke={COLORS.grey} strokeWidth={3.5} strokeDasharray="16 14" fill="none" />
          <path className="s3-beam" d="M 980 1400 L 1520 1560" stroke={COLORS.red} strokeWidth={4} strokeDasharray="12 12" fill="none" />
          <path className="s3-beam" d="M 2740 1400 L 2320 1560" stroke={COLORS.red} strokeWidth={4} strokeDasharray="12 12" fill="none" />

          {[
            [1880, 600],
            [660, 1010],
            [3070, 980],
            [1250, 1480],
            [2530, 1480],
          ].map(([cx, cy], idx) => (
            <g key={idx} className="s3-cut" transform={`translate(${cx} ${cy})`}>
              <line x1={-24} y1={-24} x2={24} y2={24} stroke={COLORS.red} strokeWidth={6} />
              <line x1={24} y1={-24} x2={-24} y2={24} stroke={COLORS.red} strokeWidth={6} />
            </g>
          ))}
        </svg>

        {/* Five out-of-sync 3D obsidian telemetry slabs */}
        {SLABS.map((s, idx) => {
          const ox = Math.sin(t * 0.9 * speed + s.phase) * 34;
          const oy = Math.cos(t * 1.25 * speed + s.phase) * 26;
          const barW = ((t * (0.3 + idx * 0.09) + s.phase) % 1) * 100;
          return (
            <MonolithSlab
              key={s.id}
              width={800}
              height={420}
              depth={56}
              accentEdge="top"
              className="s3-slab"
              style={{
                position: "absolute",
                left: s.x,
                top: s.y,
                transform: `translate(${ox}px, ${oy}px) rotateY(${s.rotY}deg) rotateX(${s.rotX}deg)`,
              }}
            >
              <div style={{ padding: 48, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 20, letterSpacing: "0.2em", color: COLORS.grey }}>
                  <span>{s.tag}</span>
                  <span style={{ color: COLORS.red }}>UNSYNCED</span>
                </div>
                <div style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 700, color: COLORS.white, letterSpacing: "-0.02em" }}>
                  {s.title}
                </div>
                {/* Minimal data pulse bars */}
                <div style={{ display: "flex", gap: 10, alignItems: "flex-end", height: 64 }}>
                  {Array.from({ length: 14 }).map((_, b) => {
                    const h = 14 + Math.abs(Math.sin(t * 2.1 * speed + b * 0.7 + s.phase)) * 48;
                    return (
                      <div
                        key={b}
                        style={{
                          flex: 1,
                          height: h,
                          background: b === Math.floor(barW / 7.5) ? COLORS.red : "rgba(255,255,255,0.28)",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </MonolithSlab>
          );
        })}

        {/* Central bold editorial verdict */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 30,
          }}
        >
          <div style={{ position: "absolute" }}>
            <EditorialHeadline align="center" size={146} tracking="-0.035em" className="s3-t1">
              Everything Is Moving.
            </EditorialHeadline>
          </div>
          <div style={{ position: "absolute" }}>
            <EditorialHeadline align="center" size={166} tracking="-0.04em" className="s3-t2">
              Nothing Is <span style={{ color: COLORS.red }}>Connected.</span>
            </EditorialHeadline>
          </div>
        </div>
      </div>
    </CinemaStage>
  );
};
