import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { seededRandom, useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

type ActivityChip = {
  id: number;
  label: string;
  x: number;
  y: number;
  appearAt: number;
  driftX: number;
  driftY: number;
};

const LABELS = [
  "AD IMPRESSION",
  "SOCIAL POST",
  "CLICK",
  "CAMPAIGN #",
  "BANNER",
  "REEL",
  "BOOST",
  "TOOL SYNC",
];

/**
 * SCENE 04 — ACTIVITY VERSUS IMPACT (29–40s · 330 frames @ 30fps)
 * Activity tokens multiply rapidly alongside soaring impressions/clicks while the
 * conversion/revenue curve remains flat. Sudden freeze frame reveals MORE ACTIVITY ≠ MORE GROWTH.
 */
export const Scene04Impact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Hard cinematic freeze at t = 7.6s
  const FREEZE_AT = 7.6;
  const effectiveT = Math.min(t, FREEZE_AT);
  const isFrozen = t >= FREEZE_AT;
  const pose = t < 5.5 ? "observing" : "thinking";

  const chips = useMemo<ActivityChip[]>(() => {
    const rand = seededRandom(404);
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      label: LABELS[i % LABELS.length] + (LABELS[i % LABELS.length].endsWith("#") ? String(i + 1) : ""),
      x: 200 + rand() * 3260,
      y: 260 + rand() * 1440,
      appearAt: 0.2 + i * 0.26,
      driftX: (rand() - 0.5) * 60,
      driftY: -20 - rand() * 45,
    }));
  }, []);

  const impressions = Math.round(Math.min(effectiveT * 18400, 140000));
  const clicks = Math.round(Math.min(effectiveT * 2900, 22000));

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s4-eyebrow", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.15);
    tl.fromTo(".s4-chart-frame", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, 0.35);

    // Rising vanity curve vs stubbornly flat revenue line
    tl.fromTo(".s4-curve-activity", { drawSVG: "0%" }, { drawSVG: "100%", duration: 6.4, ease: "power2.in" }, 0.6);
    tl.fromTo(".s4-curve-revenue", { drawSVG: "0%" }, { drawSVG: "100%", duration: 6.4, ease: "none" }, 0.6);

    // Freeze moment: noise dims cleanly, verdict locks center
    tl.to(".s4-noise-layer", { opacity: 0.16, duration: 0.35, ease: "power2.out" }, FREEZE_AT);
    tl.to(".s4-chart-frame", { opacity: 0.3, scale: 0.96, duration: 0.45, ease: "power2.out" }, FREEZE_AT);
    tl.fromTo(".s4-verdict-bg", { opacity: 0 }, { opacity: 1, duration: 0.35 }, FREEZE_AT);
    tl.fromTo(".s4-verdict", { y: 60, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "expo.out" }, FREEZE_AT + 0.15);

    // Clean disappearance into Scene 05
    tl.to(".s4-noise-layer, .s4-chart-frame", { opacity: 0, duration: 0.6 }, 10.2);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={8} fadeOutFrames={10}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Multiplying activity cards (deterministic, freezes instantly at 7.6s) */}
        <div className="s4-noise-layer" style={{ position: "absolute", inset: 0 }}>
          {chips.map((c) => {
            if (effectiveT < c.appearAt) return null;
            const age = Math.min(1, (effectiveT - c.appearAt) / 0.4);
            const dx = (effectiveT - c.appearAt) * c.driftX;
            const dy = (effectiveT - c.appearAt) * c.driftY;
            return (
              <div
                key={c.id}
                style={{
                  position: "absolute",
                  left: c.x + dx,
                  top: c.y + dy,
                  padding: "14px 24px",
                  border: `1.5px solid ${c.id % 4 === 0 ? COLORS.white : COLORS.grey}`,
                  background: "rgba(14,14,14,0.88)",
                  opacity: age * 0.78,
                  fontFamily: FONTS.body,
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  color: COLORS.white,
                }}
              >
                {c.label}
              </div>
            );
          })}
        </div>

        {/* Performance comparison chart */}
        <div
          className="s4-chart-frame"
          style={{
            position: "absolute",
            left: 1120,
            top: 460,
            width: 2340,
            height: 1120,
            background: "rgba(12,12,12,0.92)",
            border: `2px solid ${COLORS.white}`,
            padding: 64,
            boxSizing: "border-box",
          }}
        >
          {/* Metric strip */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <div>
              <div style={{ fontFamily: FONTS.body, fontSize: 22, letterSpacing: "0.18em", color: COLORS.grey }}>
                ACTIVITY METRICS (ILLUSTRATIVE)
              </div>
              <div style={{ display: "flex", gap: 80, marginTop: 14 }}>
                <div>
                  <span style={{ fontFamily: FONTS.display, fontSize: 58, fontWeight: 700, color: COLORS.white }}>
                    {impressions.toLocaleString("en-US")}
                  </span>
                  <span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.grey, marginLeft: 14 }}>IMPRESSIONS</span>
                </div>
                <div>
                  <span style={{ fontFamily: FONTS.display, fontSize: 58, fontWeight: 700, color: COLORS.white }}>
                    {clicks.toLocaleString("en-US")}
                  </span>
                  <span style={{ fontFamily: FONTS.body, fontSize: 22, color: COLORS.grey, marginLeft: 14 }}>CLICKS</span>
                </div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: FONTS.body, fontSize: 22, letterSpacing: "0.18em", color: COLORS.red }}>
                {isFrozen ? "PAUSED" : "RUNNING"}
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 24, color: COLORS.grey, marginTop: 6 }}>
                Conversions / Revenue: Flat
              </div>
            </div>
          </div>

          {/* Chart SVG */}
          <svg viewBox="0 0 2200 760" width="100%" height={760}>
            {[120, 270, 420, 570, 700].map((y) => (
              <line key={y} x1={40} y1={y} x2={2160} y2={y} stroke={COLORS.grey} strokeWidth={1.2} strokeOpacity={0.22} />
            ))}
            <line x1={40} y1={700} x2={2160} y2={700} stroke={COLORS.white} strokeWidth={2.5} strokeOpacity={0.6} />

            {/* Surging activity curve */}
            <path
              className="s4-curve-activity"
              d="M 40 660 C 420 620, 720 490, 1080 390 C 1420 290, 1720 150, 2140 60"
              fill="none"
              stroke={COLORS.white}
              strokeWidth={6}
            />
            {/* Flat conversion/revenue line */}
            <path
              className="s4-curve-revenue"
              d="M 40 620 L 2140 608"
              fill="none"
              stroke={COLORS.red}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <text x={1820} y={118} fill={COLORS.white} fontFamily={FONTS.body} fontSize={26} fontWeight={600} letterSpacing="0.14em">
              ACTIVITY ↑
            </text>
            <text x={1700} y={580} fill={COLORS.red} fontFamily={FONTS.body} fontSize={26} fontWeight={700} letterSpacing="0.14em">
              BUSINESS GROWTH —
            </text>
          </svg>
        </div>

        {/* Character observing discrepancy */}
        <div style={{ position: "absolute", left: 380, top: 938 }}>
          <Character pose={pose} surface="dark" height={762} />
        </div>

        {/* Eyebrow */}
        <div style={{ position: "absolute", left: 260, top: 180 }}>
          <SystemEyebrow className="s4-eyebrow" accentDot>
            Scene 04 · Activity Versus Impact
          </SystemEyebrow>
        </div>

        {/* Freeze overlay verdict */}
        <div
          className="s4-verdict-bg"
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(9,9,9,0.58)",
            opacity: 0,
            pointerEvents: "none",
          }}
        />
        <div
          className="s4-verdict"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 860,
            opacity: 0,
          }}
        >
          <EditorialHeadline align="center" size={168} tracking="-0.03em">
            More Activity{" "}
            <span style={{ color: COLORS.red, margin: "0 24px" }}>≠</span>{" "}
            More Growth
          </EditorialHeadline>
        </div>
      </div>
    </SceneFrame>
  );
};
