import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import { PORTFOLIO_COVERS, PortfolioCover } from "../../components/PortfolioCover/PortfolioCover";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

/**
 * SCENE 07 — THE WORK BEHIND GROWTH (V2 Cinema Edition · 57–69s · 360f)
 * Museum-grade sweeping 3D isometric editorial gallery showcasing all 7
 * illustrative presentation spreads with layered parallax depth, cast shadows,
 * and dynamic close-up camera travel. Zero fabricated client names or stats.
 */
export const Scene07Work: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic sweeping 3D dolly across all 7 massive overlapping plates
  const dollyX = interpolate(frame, [0, 320, 360], [1200, -2450, -2780], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dollyY = interpolate(frame, [0, 180, 360], [80, -30, 20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camRotY = interpolate(frame, [0, 180, 360], [-24, -14, -6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camRotX = interpolate(frame, [0, 360], [14, 6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Active chapter label synced smoothly across the 12s sweep
  const activeIdx = Math.min(
    PORTFOLIO_COVERS.length - 1,
    Math.floor(interpolate(frame, [0, 320], [0, 6.99], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );
  const activeCover = PORTFOLIO_COVERS[activeIdx];

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s7-title", { y: 110, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "sarvopaya" }, 0.15);
    tl.fromTo(".s7-rail", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "cinemaSnap" }, 0.25);

    tl.fromTo(
      ".s7-plate",
      { opacity: 0, z: -260, y: 120 },
      { opacity: 1, z: 0, y: 0, duration: 0.9, stagger: 0.16, ease: "sarvopaya" },
      0.25
    );
  }, []);

  return (
    <CinemaStage sceneCode="07" sceneTitle="THE WORK BEHIND GROWTH" globalStartSec={57} fadeInFrames={5} fadeOutFrames={5}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Back architectural depth grid lines */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0, opacity: 0.28 }}>
          {[540, 1080, 1620].map((y) => (
            <line key={y} x1={0} y1={y} x2={3840} y2={y} stroke="rgba(255,255,255,0.14)" strokeWidth={1.5} />
          ))}
        </svg>

        {/* Continuous red horizon conduit cutting through the 3D showcase */}
        <div
          className="s7-rail"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1140,
            height: 4,
            background: COLORS.red,
            transformOrigin: "left center",
          }}
        />

        {/* Monumental top-left title */}
        <div style={{ position: "absolute", left: 200, top: 180, zIndex: 30 }}>
          <EditorialHeadline size={120} tracking="-0.04em" className="s7-title">
            Strategy To <span style={{ color: COLORS.red }}>Execution.</span>
          </EditorialHeadline>
        </div>

        {/* Dynamic live chapter indicator top right */}
        <div
          style={{
            position: "absolute",
            right: 200,
            top: 215,
            textAlign: "right",
            zIndex: 30,
          }}
        >
          <div style={{ fontFamily: "monospace", fontSize: 22, letterSpacing: "0.24em", color: COLORS.red }}>
            PLATE {activeCover.num} / 07
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 700, color: COLORS.white, marginTop: 6 }}>
            {activeCover.category}
          </div>
        </div>

        {/* Sweeping 3D Isometric Gallery Plane */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            perspective: 2600,
            perspectiveOrigin: "50% 48%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 110,
              transform: `translate3d(${dollyX}px, ${dollyY}px, 0px) rotateX(${camRotX}deg) rotateY(${camRotY}deg)`,
              transformStyle: "preserve-3d",
              marginTop: 150,
            }}
          >
            {PORTFOLIO_COVERS.map((spec, idx) => (
              <div
                key={spec.id}
                className="s7-plate"
                style={{
                  transform: `translateZ(${idx % 2 === 0 ? 120 : -60}px) scale(1.24)`,
                  transformStyle: "preserve-3d",
                  marginTop: idx % 2 === 0 ? -90 : 90,
                }}
              >
                <PortfolioCover
                  spec={spec}
                  style={{
                    boxShadow: "0 34px 56px rgba(0,0,0,0.72)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Subtle bottom editorial caption */}
        <div
          style={{
            position: "absolute",
            left: 200,
            bottom: 118,
            fontFamily: "monospace",
            fontSize: 22,
            letterSpacing: "0.2em",
            color: COLORS.grey,
            zIndex: 30,
          }}
        >
          BRAND · DEMAND · ACQUISITION · EXPERIENCE · PERFORMANCE
        </div>
      </div>
    </CinemaStage>
  );
};
