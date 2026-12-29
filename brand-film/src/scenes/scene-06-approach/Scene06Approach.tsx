import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import { MonolithSlab } from "../../components/ArchitecturalForms/Monolith3D";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

const NODES = [
  { id: "strategy", num: "01", title: "STRATEGY", sub: "Direction & Positioning", x: 340, y: 400 },
  { id: "creative", num: "02", title: "CREATIVE", sub: "Distinctive Identity", x: 2660, y: 400 },
  { id: "performance", num: "03", title: "PERFORMANCE", sub: "Demand & Acquisition", x: 340, y: 1220 },
  { id: "technology", num: "04", title: "TECHNOLOGY", sub: "Systems & Experience", x: 2660, y: 1220 },
];

const SPOKE_PATHS = [
  "M 1180 610 L 1920 1020",
  "M 2660 610 L 1920 1020",
  "M 1180 1430 L 1920 1020",
  "M 2660 1430 L 1920 1020",
];

/**
 * SCENE 06 — THE SARVOPAYA APPROACH (V2 Cinema Edition · 46–57s · 330f)
 * Orbital precision architecture uniting STRATEGY, CREATIVE, PERFORMANCE, and
 * TECHNOLOGY via red fiber-optic conduits and animated light pulses converging
 * on one central geometric nexus. Exits via dramatic optical zoom-through.
 */
export const Scene06Approach: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(frame, [0, 275, 330], [0.94, 1.04, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tiltX = interpolate(frame, [0, 240, 330], [14, 4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    // Central spine sweeps straight in from Scene 05
    tl.fromTo(".s6-spine", { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.9, ease: "cinemaSnap" }, 0.0);
    tl.fromTo(".s6-nexus", { scale: 0, opacity: 0, svgOrigin: "1920 1020" }, { scale: 1, opacity: 1, duration: 0.7, ease: "cinemaSnap" }, 0.55);
    tl.fromTo(".s6-ring", { opacity: 0, scale: 0.65, svgOrigin: "1920 1020" }, { opacity: 1, scale: 1, duration: 1.1, stagger: 0.14, ease: "sarvopaya" }, 0.8);
    tl.to(".s6-ring-dash", { rotation: 90, duration: 9.0, ease: "none", svgOrigin: "1920 1020" }, 0.9);

    // 4 sculpted monolith pillars slam onto system grid
    tl.fromTo(".s6-node-0", { x: -240, y: -120, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.75, ease: "cinemaSnap" }, 1.2);
    tl.fromTo(".s6-node-1", { x: 240, y: -120, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.75, ease: "cinemaSnap" }, 1.38);
    tl.fromTo(".s6-node-2", { x: -240, y: 120, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.75, ease: "cinemaSnap" }, 1.56);
    tl.fromTo(".s6-node-3", { x: 240, y: 120, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.75, ease: "cinemaSnap" }, 1.74);

    // Red conduits lock in
    tl.fromTo(".s6-spoke", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.0, stagger: 0.14, ease: "cinemaSnap" }, 2.1);
    tl.fromTo(".s6-frame", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "sarvopaya" }, 3.2);

    // Title reveal
    tl.fromTo(".s6-title", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "sarvopaya" }, 4.2);
  }, []);

  return (
    <CinemaStage sceneCode="06" sceneTitle="THE SARVOPAYA APPROACH" globalStartSec={46} fadeInFrames={5} fadeOutFrames={6}>
      <div
        ref={scopeRef}
        style={{
          position: "absolute",
          inset: 0,
          perspective: 2400,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${zoom}) rotateX(${tiltX}deg)`,
            transformOrigin: "50% 47%",
          }}
        >
          {/* SVG fiber conduits & concentric precision rings */}
          <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
            <path className="s6-spine" d="M 0 1020 L 3840 1020" stroke={COLORS.red} strokeWidth={2.5} strokeOpacity={0.28} fill="none" />
            <rect
              className="s6-frame"
              x={760}
              y={610}
              width={2320}
              height={820}
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth={2}
            />

            <circle className="s6-ring s6-ring-dash" cx={1920} cy={1020} r={350} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={2} strokeDasharray="16 20" />
            <circle className="s6-ring" cx={1920} cy={1020} r={540} fill="none" stroke={COLORS.red} strokeWidth={1.6} strokeOpacity={0.3} />

            {/* 4 red spokes */}
            {SPOKE_PATHS.map((d, idx) => (
              <path key={idx} className="s6-spoke" d={d} stroke={COLORS.red} strokeWidth={6} fill="none" />
            ))}

            {/* Live deterministic data pulses traveling inward along all 4 conduits */}
            {t > 3.1 &&
              [
                [1180, 610, 1920, 1020],
                [2660, 610, 1920, 1020],
                [1180, 1430, 1920, 1020],
                [2660, 1430, 1920, 1020],
              ].map(([x1, y1, x2, y2], idx) => {
                const u = ((t - 3.1) * 0.65 + idx * 0.25) % 1;
                const px = x1 + (x2 - x1) * u;
                const py = y1 + (y2 - y1) * u;
                return <circle key={idx} cx={px} cy={py} r={10} fill={COLORS.white} />;
              })}

            {/* Central Sarvopaya Nexus */}
            <g className="s6-nexus">
              <circle cx={1920} cy={1020} r={138} fill={COLORS.black} stroke={COLORS.red} strokeWidth={6} />
              <circle cx={1920} cy={1020} r={104} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
              <circle cx={1920} cy={1020} r={20} fill={COLORS.red} />
              <text x={1920} y={1208} textAnchor="middle" fill={COLORS.white} fontFamily="monospace" fontSize={24} fontWeight={700} letterSpacing="0.28em">
                ONE SYSTEM
              </text>
            </g>
          </svg>

          {/* Four architectural discipline monoliths */}
          {NODES.map((n, idx) => (
            <MonolithSlab
              key={n.id}
              width={840}
              height={420}
              depth={64}
              accentEdge="left"
              className={`s6-node-${idx}`}
              style={{
                position: "absolute",
                left: n.x,
                top: n.y,
              }}
            >
              <div style={{ padding: 54, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 22, color: COLORS.red }}>
                  <span>PILLAR // {n.num}</span>
                  <span style={{ color: COLORS.grey }}>LOCKED</span>
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 66, fontWeight: 700, color: COLORS.white, letterSpacing: "-0.02em" }}>
                    {n.title}
                  </div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 28, color: COLORS.grey, marginTop: 12 }}>
                    {n.sub}
                  </div>
                </div>
              </div>
            </MonolithSlab>
          ))}
        </div>

        {/* Bottom authoritative headline */}
        <div style={{ position: "absolute", bottom: 130, left: 0, right: 0, zIndex: 25 }}>
          <EditorialHeadline align="center" size={142} tracking="-0.04em" className="s6-title">
            One <span style={{ color: COLORS.red }}>Connected</span> Approach.
          </EditorialHeadline>
        </div>
      </div>
    </CinemaStage>
  );
};
