import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

const MILESTONES = [
  { num: "01", title: "UNDERSTAND.", sub: "Business goals, economics & context", x: 760 },
  { num: "02", title: "IDENTIFY.", sub: "High-leverage opportunities & gaps", x: 1920 },
  { num: "03", title: "EXECUTE WITH PURPOSE.", sub: "Coordinated action that compounds", x: 3080 },
];

const ALIGNED_SYSTEM = ["STRATEGY", "CREATIVE", "PERFORMANCE", "TECHNOLOGY"];

/**
 * SCENE 08 — PURPOSEFUL EXECUTION (69–79s · 300 frames @ 30fps)
 * Simplified, confident editorial roadmap. Character walks through 3 milestones
 * while the unified system moves forward in quiet synchrony along the red line.
 */
export const Scene08Execution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const isWalking = t < 5.6 || t > 8.4;
  const pose = isWalking ? "walking" : "pointing";
  const charX = interpolate(frame, [0, 170, 250, 300], [380, 1680, 1680, 4120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stridePhase = isWalking ? t * Math.PI * 2.2 : 0;

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s8-eyebrow", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.2);

    // Unified red roadmap line sweeping steadily forward
    tl.fromTo(".s8-roadmap", { drawSVG: "0%" }, { drawSVG: "100%", duration: 4.5, ease: "power2.inOut" }, 0.3);

    // Three milestones lock cleanly synced to VO
    tl.fromTo(".s8-m-0", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "expo.out" }, 0.8);
    tl.fromTo(".s8-m-1", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "expo.out" }, 2.1);
    tl.fromTo(".s8-m-2", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "expo.out" }, 3.4);

    // Connected discipline strip moves quietly in alignment
    tl.fromTo(".s8-chip", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.14 }, 1.2);
    tl.to(".s8-chip-track", { x: 140, duration: 7.0, ease: "none" }, 1.6);

    // Dominant statement synced with "make every effort count"
    tl.fromTo(".s8-headline", { y: 110, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, ease: "expo.out" }, 6.0);
    tl.fromTo(".s8-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.out" }, 6.5);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={10} fadeOutFrames={10}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Clean horizon & red purposeful roadmap line */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <line x1={0} y1={1700} x2={3840} y2={1700} stroke={COLORS.grey} strokeWidth={2} strokeOpacity={0.3} />
          <path
            className="s8-roadmap"
            d="M 160 1040 L 3680 1040"
            stroke={COLORS.red}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Quiet synchronized discipline strip above roadmap */}
        <div
          className="s8-chip-track"
          style={{
            position: "absolute",
            left: 260,
            top: 430,
            display: "flex",
            gap: 28,
          }}
        >
          {ALIGNED_SYSTEM.map((name) => (
            <div
              key={name}
              className="s8-chip"
              style={{
                padding: "18px 36px",
                border: `1.5px solid rgba(255,255,255,0.45)`,
                background: COLORS.charcoal,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ width: 9, height: 9, background: COLORS.red, display: "inline-block" }} />
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: COLORS.white,
                }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Three editorial roadmap milestones anchored precisely on y=1040 */}
        {MILESTONES.map((m, idx) => (
          <React.Fragment key={m.num}>
            <div
              className={`s8-m-${idx}`}
              style={{
                position: "absolute",
                left: m.x - 340,
                top: 760,
                width: 680,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                  color: COLORS.red,
                  marginBottom: 16,
                }}
              >
                {m.num}
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 52,
                  fontWeight: 700,
                  color: COLORS.white,
                  letterSpacing: "0.02em",
                  lineHeight: 1.08,
                }}
              >
                {m.title}
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 24,
                  color: COLORS.grey,
                  marginTop: 14,
                }}
              >
                {m.sub}
              </div>
            </div>
            <div
              className={`s8-m-${idx}`}
              style={{
                position: "absolute",
                left: m.x - 14,
                top: 1026,
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: COLORS.black,
                border: `5px solid ${COLORS.red}`,
                zIndex: 5,
              }}
            />
          </React.Fragment>
        ))}

        {/* Founder moving purposefully cleanly below roadmap line on floor y=1700 */}
        <div
          style={{
            position: "absolute",
            left: charX,
            top: 1080,
            zIndex: 10,
          }}
        >
          <Character pose={pose} surface="dark" height={675} stridePhase={stridePhase} />
        </div>

        {/* Header */}
        <div style={{ position: "absolute", left: 260, top: 150 }}>
          <SystemEyebrow className="s8-eyebrow" accentDot>
            Scene 08 · Purposeful Execution
          </SystemEyebrow>
        </div>

        {/* Final statement lockup */}
        <div style={{ position: "absolute", left: 260, right: 260, bottom: 150 }}>
          <EditorialHeadline align="center" size={120} className="s8-headline">
            Make Every Effort <span style={{ color: COLORS.red }}>Count.</span>
          </EditorialHeadline>
          <div
            className="s8-rule"
            style={{
              height: 5,
              width: 300,
              background: COLORS.red,
              margin: "32px auto 0",
              transformOrigin: "center center",
            }}
          />
        </div>
      </div>
    </SceneFrame>
  );
};
