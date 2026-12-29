import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import { MonolithSlab, PerspectiveGridFloor } from "../../components/ArchitecturalForms/Monolith3D";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

const STEPS = [
  { num: "01", title: "UNDERSTAND.", sub: "Business goals, economics & context" },
  { num: "02", title: "IDENTIFY.", sub: "High-leverage opportunities & gaps" },
  { num: "03", title: "EXECUTE.", sub: "Coordinated action with purpose" },
];

/**
 * SCENE 08 — PURPOSEFUL EXECUTION (V2 Cinema Edition · 69–79s · 300f)
 * Sweeping forward runway toward a sharp vanishing horizon with 3 monolith
 * milestone pillars lighting sequentially before slamming in MAKE EVERY EFFORT COUNT.
 */
export const Scene08Execution: React.FC = () => {
  const frame = useCurrentFrame();

  const horizonZoom = interpolate(frame, [0, 300], [1, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    // Red vanishing runway streaks straight toward horizon
    tl.fromTo(".s8-runway", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "cinemaSnap" }, 0.1);
    tl.fromTo(".s8-floor", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.0);

    // 3 obsidian milestone pillars lock in sequentially
    tl.fromTo(".s8-p-0", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "sarvopaya" }, 0.45);
    tl.fromTo(".s8-p-1", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "sarvopaya" }, 1.65);
    tl.fromTo(".s8-p-2", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "sarvopaya" }, 2.95);

    // Active red indicator pulses smoothly along the 3 steps
    tl.fromTo(".s8-scan", { x: 0 }, { x: 1140, duration: 1.2, ease: "cinemaSnap" }, 1.5);
    tl.to(".s8-scan", { x: 2280, duration: 1.2, ease: "cinemaSnap" }, 2.8);

    // Disciplines synchronized strip
    tl.fromTo(".s8-strip", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 3.8);

    // Final impactful verdict synced with "We're here to make every effort count."
    tl.to(".s8-pillars-wrap", { opacity: 0.22, scale: 0.96, duration: 0.55, ease: "cinemaWhip" }, 5.6);
    tl.fromTo(".s8-final-1", { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "sarvopaya" }, 5.85);
    tl.fromTo(".s8-final-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "cinemaSnap" }, 6.35);
    tl.to(".s8-scene-body", { scale: 1.12, opacity: 0, duration: 0.55, ease: "cinemaWhip" }, 9.4);
  }, []);

  return (
    <CinemaStage sceneCode="08" sceneTitle="PURPOSEFUL EXECUTION" globalStartSec={69} fadeInFrames={5} fadeOutFrames={5}>
      <div
        ref={scopeRef}
        className="s8-scene-body"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${horizonZoom})`,
          transformOrigin: "50% 44%",
        }}
      >
        <PerspectiveGridFloor className="s8-floor" color="rgba(255,255,255,0.13)" />

        {/* Architectural red vanishing runway lines */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <path className="s8-runway" d="M 1920 820 L 420 2160" stroke={COLORS.red} strokeWidth={4} strokeOpacity={0.55} fill="none" />
          <path className="s8-runway" d="M 1920 820 L 3420 2160" stroke={COLORS.red} strokeWidth={4} strokeOpacity={0.55} fill="none" />
          <path className="s8-runway" d="M 1920 820 L 1920 2160" stroke={COLORS.red} strokeWidth={6} fill="none" />
          <circle cx={1920} cy={820} r={10} fill={COLORS.red} />
        </svg>

        {/* Three monumental milestone monoliths */}
        <div
          className="s8-pillars-wrap"
          style={{
            position: "absolute",
            left: 260,
            top: 560,
            display: "flex",
            gap: 100,
          }}
        >
          {/* Active travelling red top-frame highlight */}
          <div
            className="s8-scan"
            style={{
              position: "absolute",
              left: 0,
              top: -6,
              width: 1040,
              height: 6,
              background: COLORS.red,
              zIndex: 15,
            }}
          />

          {STEPS.map((st, idx) => (
            <MonolithSlab
              key={st.num}
              width={1040}
              height={540}
              depth={64}
              className={`s8-p-${idx}`}
            >
              <div style={{ padding: 64, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 24, color: COLORS.red }}>
                  <span>PHASE // {st.num}</span>
                  <span style={{ color: COLORS.grey }}>→</span>
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 88, fontWeight: 700, color: COLORS.white, letterSpacing: "-0.03em", lineHeight: 1 }}>
                    {st.title}
                  </div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 30, color: COLORS.grey, marginTop: 20 }}>
                    {st.sub}
                  </div>
                </div>
              </div>
            </MonolithSlab>
          ))}
        </div>

        {/* Synchronized quiet capabilities ribbon */}
        <div
          className="s8-strip"
          style={{
            position: "absolute",
            top: 1245,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 12,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 48,
              padding: "20px 48px",
              background: "rgba(9,9,9,0.94)",
              border: "1.5px solid rgba(255,255,255,0.18)",
              fontFamily: "monospace",
              fontSize: 24,
              letterSpacing: "0.24em",
              color: COLORS.softWhite,
            }}
          >
            {["STRATEGY", "CREATIVE", "PERFORMANCE", "TECHNOLOGY"].map((cap) => (
              <span key={cap} style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
                <span style={{ width: 9, height: 9, background: COLORS.red, display: "inline-block" }} />
                {cap}
              </span>
            ))}
          </div>
        </div>

        {/* Final impactful editorial statement */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 30,
            pointerEvents: "none",
          }}
        >
          <EditorialHeadline align="center" size={186} tracking="-0.045em" className="s8-final-1">
            Make Every Effort <span style={{ color: COLORS.red }}>Count.</span>
          </EditorialHeadline>
          <div
            className="s8-final-rule"
            style={{
              width: 520,
              height: 6,
              background: COLORS.red,
              marginTop: 48,
              transformOrigin: "center center",
            }}
          />
        </div>
      </div>
    </CinemaStage>
  );
};
