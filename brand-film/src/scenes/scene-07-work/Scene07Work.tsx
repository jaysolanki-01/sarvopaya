import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { PORTFOLIO_COVERS, PortfolioCover } from "../../components/PortfolioCover/PortfolioCover";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

/**
 * SCENE 07 — THE WORK BEHIND GROWTH (57–69s · 360 frames @ 30fps)
 * Premium 3D editorial gallery showcasing 7 realistic illustrative presentation covers
 * connected by the red narrative line. Zero fabricated client names or statistics.
 */
export const Scene07Work: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Smooth horizontal gallery dolly sweeping across all 7 covers
  const railX = interpolate(frame, [0, 320, 360], [640, -1480, -1620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Character walks purposefully through the gallery foreground
  const charX = interpolate(frame, [0, 360], [340, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stridePhase = t * Math.PI * 2.1;

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s7-eyebrow", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.2);
    tl.fromTo(".s7-headline", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out" }, 0.45);
    tl.fromTo(".s7-rail-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.2, ease: "power3.inOut" }, 0.2);

    // Controlled 3D entry rotation & subtle settle for each cover
    tl.fromTo(
      ".s7-cover-wrap",
      { opacity: 0, rotateY: -36, z: -220, y: 70 },
      { opacity: 1, rotateY: -12, z: 0, y: 0, duration: 1.15, stagger: 0.34, ease: "power3.out" },
      0.5
    );

    // Transition alignment toward forward path at end
    tl.to(".s7-cover-wrap", { rotateY: 0, scale: 0.9, y: -40, opacity: 0.65, duration: 1.2, ease: "power2.in" }, 10.6);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={10} fadeOutFrames={10}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Connecting red horizon rail running behind all 7 covers */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <path
            className="s7-rail-line"
            d="M 0 860 L 3840 860"
            stroke={COLORS.red}
            strokeWidth={4}
            fill="none"
          />
          <line x1={0} y1={1890} x2={3840} y2={1890} stroke={COLORS.grey} strokeWidth={2} strokeOpacity={0.35} />
        </svg>

        {/* Top header */}
        <div style={{ position: "absolute", left: 260, top: 120 }}>
          <SystemEyebrow className="s7-eyebrow" accentDot>
            Scene 07 · The Work Behind Growth
          </SystemEyebrow>
          <div style={{ marginTop: 22 }}>
            <EditorialHeadline size={92} className="s7-headline">
              Strategy To <span style={{ color: COLORS.red }}>Execution.</span>
            </EditorialHeadline>
          </div>
        </div>

        {/* 3D editorial gallery rail */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 410,
            width: "100%",
            height: 820,
            perspective: 2400,
            perspectiveOrigin: "50% 50%",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 20,
              display: "flex",
              alignItems: "center",
              gap: 96,
              transform: `translateX(${railX}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            {PORTFOLIO_COVERS.map((spec, idx) => (
              <div
                key={spec.id}
                className="s7-cover-wrap"
                style={{
                  transformStyle: "preserve-3d",
                  marginTop: idx % 2 === 0 ? -24 : 28,
                }}
              >
                <PortfolioCover spec={spec} />
              </div>
            ))}
          </div>
        </div>

        {/* Founder walking smoothly through gallery foreground — unobstructed below covers */}
        <div
          style={{
            position: "absolute",
            left: charX,
            top: 1325,
            zIndex: 20,
          }}
        >
          <Character pose="walking" surface="dark" height={615} stridePhase={stridePhase} />
        </div>
      </div>
    </SceneFrame>
  );
};
