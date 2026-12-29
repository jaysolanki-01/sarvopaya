import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import {
  GhostIndex,
  MonolithSlab,
  PerspectiveGridFloor,
} from "../../components/ArchitecturalForms/Monolith3D";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

/**
 * SCENE 02 — THE CHANGING MARKET (V2 Cinema Edition · 8–17s · 270f)
 * Three rapid-cut cinematic visual beats synced to narration:
 *  Beat A (0–3s): Sweeping live market waveform + MARKETS EVOLVE.
 *  Beat B (3–6s): Rotating radar aperture + shifting segment cards + EXPECTATIONS CHANGE.
 *  Beat C (6–9s): Obsidian monolith blades slam inward + COMPETITION INTENSIFIES.
 */
export const Scene02Market: React.FC = () => {
  const frame = useCurrentFrame();
  const waveShift = interpolate(frame, [0, 270], [0, -560]);

  const scopeRef = useSceneTimeline((tl) => {
    // Beat A: 0.0 -> 3.0s
    tl.fromTo(".s2-beat-a", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.0);
    tl.fromTo(".s2-wave-red", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.5, ease: "cinemaSnap" }, 0.15);
    tl.fromTo(".s2-wave-white", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.7, ease: "sarvopaya" }, 0.25);
    tl.fromTo(".s2-a-title", { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "sarvopaya" }, 0.2);
    tl.to(".s2-beat-a", { opacity: 0, scale: 1.08, duration: 0.35, ease: "cinemaWhip" }, 2.7);

    // Beat B: 3.0 -> 6.0s (sharp shutter switch)
    tl.fromTo(".s2-beat-b", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.4, ease: "cinemaSnap" }, 2.95);
    tl.fromTo(".s2-radar", { rotation: -45, svgOrigin: "1920 1120" }, { rotation: 65, duration: 3.2, ease: "none", svgOrigin: "1920 1120" }, 2.95);
    tl.fromTo(".s2-seg", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: "sarvopaya" }, 3.15);
    tl.fromTo(".s2-focus-box", { x: 0 }, { x: 716, duration: 1.1, ease: "cinemaSnap" }, 4.25);
    tl.fromTo(".s2-b-title", { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "sarvopaya" }, 3.05);
    tl.to(".s2-beat-b", { opacity: 0, y: -60, duration: 0.35, ease: "cinemaWhip" }, 5.7);

    // Beat C: 6.0 -> 9.0s (monolith blades slam inward)
    tl.fromTo(".s2-beat-c", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 5.9);
    tl.fromTo(".s2-blade-l", { x: -900, skewX: -12 }, { x: 0, skewX: -6, duration: 0.72, stagger: 0.1, ease: "cinemaSnap" }, 5.95);
    tl.fromTo(".s2-blade-r", { x: 900, skewX: 12 }, { x: 0, skewX: 6, duration: 0.72, stagger: 0.1, ease: "cinemaSnap" }, 6.0);
    tl.fromTo(".s2-c-title", { scale: 1.18, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "sarvopaya" }, 6.15);
    tl.fromTo(".s2-c-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "cinemaSnap" }, 6.45);
  }, []);

  return (
    <CinemaStage sceneCode="02" sceneTitle="THE CHANGING MARKET" globalStartSec={8} fadeInFrames={5} fadeOutFrames={5}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        <GhostIndex size={1080} style={{ right: 80, top: 240 }}>
          02
        </GhostIndex>
        <PerspectiveGridFloor color="rgba(255,255,255,0.11)" />

        {/* ── BEAT A: MARKETS EVOLVE ─────────────────────────────────── */}
        <div className="s2-beat-a" style={{ position: "absolute", inset: 0 }}>
          <svg
            viewBox="0 0 4600 2160"
            width={4600}
            height={2160}
            style={{
              position: "absolute",
              left: waveShift,
              top: 0,
            }}
          >
            {[720, 960, 1200, 1440].map((y) => (
              <line key={y} x1={0} y1={y} x2={4600} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
            ))}
            <path
              className="s2-wave-white"
              d="M 0 1280 C 480 1120, 820 1440, 1340 1100 C 1860 760, 2240 1280, 2820 920 C 3360 600, 3880 1080, 4600 720"
              fill="none"
              stroke={COLORS.white}
              strokeWidth={4}
              strokeOpacity={0.75}
            />
            <path
              className="s2-wave-red"
              d="M 0 1420 C 540 1320, 960 980, 1520 1240 C 2080 1500, 2560 820, 3120 940 C 3680 1060, 4120 560, 4600 500"
              fill="none"
              stroke={COLORS.red}
              strokeWidth={7}
            />
          </svg>
          <div style={{ position: "absolute", left: 220, top: 340 }}>
            <div style={{ fontFamily: "monospace", fontSize: 24, letterSpacing: "0.24em", color: COLORS.red, marginBottom: 24 }}>
              SIGNAL // 01 — VOLATILITY
            </div>
            <EditorialHeadline size={216} tracking="-0.04em" className="s2-a-title">
              Markets <span style={{ color: COLORS.red }}>Evolve.</span>
            </EditorialHeadline>
          </div>
        </div>

        {/* ── BEAT B: EXPECTATIONS CHANGE ────────────────────────────── */}
        <div className="s2-beat-b" style={{ position: "absolute", inset: 0, opacity: 0 }}>
          <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
            <g className="s2-radar">
              <circle cx={1920} cy={1120} r={540} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={2} strokeDasharray="16 20" />
              <circle cx={1920} cy={1120} r={340} fill="none" stroke={COLORS.red} strokeWidth={2.5} strokeOpacity={0.5} strokeDasharray="80 40" />
              <line x1={1340} y1={1120} x2={2500} y2={1120} stroke="rgba(255,255,255,0.14)" strokeWidth={1.5} />
              <line x1={1920} y1={540} x2={1920} y2={1700} stroke="rgba(255,255,255,0.14)" strokeWidth={1.5} />
            </g>
          </svg>

          <div style={{ position: "absolute", top: 260, left: 0, right: 0 }}>
            <EditorialHeadline align="center" size={184} tracking="-0.04em" className="s2-b-title">
              Expectations <span style={{ color: COLORS.red }}>Change.</span>
            </EditorialHeadline>
          </div>

          {/* 4 architectural buyer-signal cards with shifting red target frame */}
          <div
            style={{
              position: "absolute",
              left: 492,
              top: 940,
              display: "flex",
              gap: 56,
            }}
          >
            <div
              className="s2-focus-box"
              style={{
                position: "absolute",
                left: 704,
                top: -22,
                width: 684,
                height: 394,
                border: `4px solid ${COLORS.red}`,
                pointerEvents: "none",
                zIndex: 10,
              }}
            />
            {[
              { code: "A", label: "SPEED", sub: "Instant digital journeys" },
              { code: "B", label: "TRUST", sub: "Distinctive brand authority" },
              { code: "C", label: "RELEVANCE", sub: "Precision audience fit" },
              { code: "D", label: "EXPERIENCE", sub: "Cohesive multi-channel UX" },
            ].map((item) => (
              <MonolithSlab
                key={item.code}
                width={660}
                height={350}
                depth={36}
                className="s2-seg"
              >
                <div style={{ padding: 48, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 22, color: COLORS.grey }}>
                    <span>SHIFT // {item.code}</span>
                    <span style={{ color: COLORS.red }}>●</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 700, color: COLORS.white, letterSpacing: "-0.02em" }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: FONTS.body, fontSize: 26, color: COLORS.grey, marginTop: 10 }}>
                      {item.sub}
                    </div>
                  </div>
                </div>
              </MonolithSlab>
            ))}
          </div>
        </div>

        {/* ── BEAT C: COMPETITION INTENSIFIES ────────────────────────── */}
        <div className="s2-beat-c" style={{ position: "absolute", inset: 0, opacity: 0, perspective: 1800 }}>
          {/* Left obsidian blades slamming inward */}
          <MonolithSlab width={460} height={1540} depth={90} accentEdge="top" className="s2-blade-l" style={{ position: "absolute", left: 160, top: 380 }}>
            <div style={{ padding: 40, fontFamily: "monospace", fontSize: 20, color: COLORS.grey }}>ENTRANTS // 01</div>
          </MonolithSlab>
          <MonolithSlab width={340} height={1220} depth={70} className="s2-blade-l" style={{ position: "absolute", left: 660, top: 560 }}>
            <div style={{ padding: 36, fontFamily: "monospace", fontSize: 20, color: COLORS.grey }}>PRICE // 02</div>
          </MonolithSlab>

          {/* Right obsidian blades slamming inward */}
          <MonolithSlab width={460} height={1540} depth={90} accentEdge="top" className="s2-blade-r" style={{ position: "absolute", right: 160, top: 380 }}>
            <div style={{ padding: 40, fontFamily: "monospace", fontSize: 20, color: COLORS.grey }}>MEDIA // 03</div>
          </MonolithSlab>
          <MonolithSlab width={340} height={1220} depth={70} className="s2-blade-r" style={{ position: "absolute", right: 660, top: 560 }}>
            <div style={{ padding: 36, fontFamily: "monospace", fontSize: 20, color: COLORS.grey }}>SHARE // 04</div>
          </MonolithSlab>

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 20,
            }}
          >
            <EditorialHeadline align="center" size={192} tracking="-0.04em" className="s2-c-title">
              Competition
            </EditorialHeadline>
            <EditorialHeadline align="center" size={192} tracking="-0.04em" color={COLORS.red} className="s2-c-title">
              Intensifies.
            </EditorialHeadline>
            <div
              className="s2-c-bar"
              style={{
                width: 520,
                height: 6,
                background: COLORS.white,
                marginTop: 48,
                transformOrigin: "center center",
              }}
            />
          </div>
        </div>
      </div>
    </CinemaStage>
  );
};
