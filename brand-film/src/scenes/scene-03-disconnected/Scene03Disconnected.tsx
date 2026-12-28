import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import {
  IconAds,
  IconAnalytics,
  IconSocial,
  IconTech,
  IconWeb,
} from "../../components/BusinessIcons/BusinessIcons";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

type PanelSpec = {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  phase: number;
  icon: React.ReactNode;
};

const PANELS: PanelSpec[] = [
  { id: "social", label: "SOCIAL MEDIA", sub: "Content Cadence", x: 520, y: 520, phase: 0, icon: <IconSocial size={72} /> },
  { id: "ads", label: "ADVERTISING", sub: "Paid Campaigns", x: 2660, y: 490, phase: 1.3, icon: <IconAds size={72} /> },
  { id: "website", label: "WEBSITE", sub: "Landing Pages", x: 420, y: 1120, phase: 2.4, icon: <IconWeb size={72} /> },
  { id: "analytics", label: "ANALYTICS", sub: "Dashboards", x: 2740, y: 1100, phase: 3.1, icon: <IconAnalytics size={72} /> },
  { id: "tech", label: "TECHNOLOGY", sub: "Stack & Tools", x: 2180, y: 1520, phase: 4.0, icon: <IconTech size={72} /> },
];

/**
 * SCENE 03 — THE DISCONNECTED APPROACH (17–29s · 360 frames @ 30fps)
 * Five independent workspace panels operate out of sync. Thin connecting strokes
 * attempt to join them and fail. Character shifts from working to thinking.
 */
export const Scene03Disconnected: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const pose = t < 6.5 ? "working" : "thinking";
  // Increasing panel tempo toward end of scene for transition into Scene 04
  const speedRamp = interpolate(frame, [0, 260, 360], [1, 1.4, 3.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s3-eyebrow", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.2);

    // Independent panel entries
    tl.fromTo(".s3-panel", { opacity: 0, scale: 0.88, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.35, ease: "power3.out" }, 0.6);

    // Failed connection attempts: draw halfway, hesitate, retract
    tl.fromTo(".s3-fail-line", { drawSVG: "0%" }, { drawSVG: "55%", duration: 1.4, stagger: 0.3, ease: "power2.out" }, 2.8);
    tl.to(".s3-fail-line", { drawSVG: "20%", opacity: 0.35, duration: 0.9, stagger: 0.2, ease: "power2.inOut" }, 5.0);
    tl.fromTo(".s3-break-x", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.2 }, 5.2);

    // Second wave of failed bridging attempts
    tl.to(".s3-fail-line", { drawSVG: "68%", opacity: 0.7, duration: 1.2, stagger: 0.25 }, 7.0);
    tl.to(".s3-fail-line", { drawSVG: "32%", opacity: 0.3, duration: 1.0, stagger: 0.2 }, 8.8);

    // Two sequential editorial statements
    tl.fromTo(".s3-head-1", { y: 110, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.6);
    tl.to(".s3-head-1", { y: -40, opacity: 0, duration: 0.5 }, 5.6);
    tl.fromTo(".s3-head-2", { y: 110, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 5.9);

    // Gradual crowding & acceleration cue at end
    tl.to(".s3-panel-group", { scale: 1.06, duration: 2.2, ease: "power2.in" }, 9.8);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={10} fadeOutFrames={8}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Floor desk / workspace baseline */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <line x1={180} y1={1700} x2={3660} y2={1700} stroke={COLORS.grey} strokeWidth={2.5} strokeOpacity={0.4} />

          {/* Broken connection lines attempting to link panels */}
          <path className="s3-fail-line" d="M 1100 660 L 2660 620" stroke={COLORS.grey} strokeWidth={3} strokeDasharray="12 12" fill="none" />
          <path className="s3-fail-line" d="M 800 840 L 720 1120" stroke={COLORS.grey} strokeWidth={3} strokeDasharray="12 12" fill="none" />
          <path className="s3-fail-line" d="M 2940 820 L 2980 1100" stroke={COLORS.grey} strokeWidth={3} strokeDasharray="12 12" fill="none" />
          <path className="s3-fail-line" d="M 1020 1260 L 2180 1620" stroke={COLORS.grey} strokeWidth={3} strokeDasharray="12 12" fill="none" />
          <path className="s3-fail-line" d="M 2740 1320 L 2460 1520" stroke={COLORS.grey} strokeWidth={3} strokeDasharray="12 12" fill="none" />

          {/* Small red break markers where connections fail */}
          {[
            [1880, 640],
            [760, 980],
            [2960, 960],
            [1600, 1440],
          ].map(([cx, cy], idx) => (
            <g key={idx} className="s3-break-x" transform={`translate(${cx} ${cy})`}>
              <line x1={-16} y1={-16} x2={16} y2={16} stroke={COLORS.red} strokeWidth={4} />
              <line x1={16} y1={-16} x2={-16} y2={16} stroke={COLORS.red} strokeWidth={4} />
            </g>
          ))}
        </svg>

        {/* Independent floating workspace panels moving out of sync */}
        <div className="s3-panel-group" style={{ position: "absolute", inset: 0, transformOrigin: "50% 50%" }}>
          {PANELS.map((p) => {
            const ox = Math.sin(t * 0.9 * speedRamp + p.phase) * 26;
            const oy = Math.cos(t * 1.15 * speedRamp + p.phase * 1.3) * 20;
            const barFill = ((t * (0.28 + (p.phase % 3) * 0.08) + p.phase) % 1) * 100;
            return (
              <div
                key={p.id}
                className="s3-panel"
                style={{
                  position: "absolute",
                  left: p.x,
                  top: p.y,
                  width: 580,
                  padding: 36,
                  background: "rgba(18,18,18,0.92)",
                  border: `2px solid ${COLORS.white}`,
                  borderColor: "rgba(255,255,255,0.68)",
                  transform: `translate(${ox}px, ${oy}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  {p.icon}
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 18,
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      color: COLORS.grey,
                    }}
                  >
                    ISOLATED
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 40,
                    fontWeight: 700,
                    color: COLORS.white,
                    marginTop: 22,
                    letterSpacing: "0.04em",
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 24,
                    color: COLORS.grey,
                    marginTop: 6,
                  }}
                >
                  {p.sub}
                </div>
                {/* Independent asynchronous activity bar */}
                <div
                  style={{
                    height: 6,
                    background: COLORS.slateLine,
                    marginTop: 26,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barFill}%`,
                      height: "100%",
                      background: COLORS.white,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Center character attempting to track all panels */}
        <div style={{ position: "absolute", left: 1920 - 256, top: 938 }}>
          <Character pose={pose} surface="dark" height={762} />
        </div>

        {/* Editorial typography header */}
        <div
          style={{
            position: "absolute",
            top: 150,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <SystemEyebrow className="s3-eyebrow" accentDot>
            Scene 03 · The Disconnected Approach
          </SystemEyebrow>
          <div style={{ position: "relative", height: 145, width: "100%" }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <EditorialHeadline align="center" size={114} className="s3-head-1">
                Everything Is Moving.
              </EditorialHeadline>
            </div>
            <div style={{ position: "absolute", inset: 0 }}>
              <EditorialHeadline align="center" size={114} className="s3-head-2">
                Nothing Is <span style={{ color: COLORS.red }}>Connected.</span>
              </EditorialHeadline>
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};
