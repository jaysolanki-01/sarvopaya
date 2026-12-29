import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import { MonolithSlab } from "../../components/ArchitecturalForms/Monolith3D";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

const TICKER_ROWS = [
  "IMPRESSIONS · CLICKS · BOOSTS · POSTS · REACH · AD SPEND · VIEWS · ",
  "CONTENT · BANNERS · REELS · DASHBOARDS · TOOLS · CAMPAIGNS · TRAFFIC · ",
  "LIKES · SHARES · AUTOMATIONS · FUNNELS · PLUGINS · REPORTS · ",
];

/**
 * SCENE 04 — ACTIVITY VERSUS IMPACT (V2 Cinema Edition · 29–40s · 330f)
 * Surging kinetic typography wall + towering monochrome vanity bar chart
 * vs ominously flat red revenue line. Hard shutter freeze at 7.6s slams in
 * monumental full-width MORE ACTIVITY ≠ MORE GROWTH.
 */
export const Scene04Impact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const FREEZE_AT = 7.6;
  const effT = Math.min(t, FREEZE_AT);
  const frozen = t >= FREEZE_AT;

  const impressions = Math.round(Math.min(effT * 18420, 140000));
  const clicks = Math.round(Math.min(effT * 2895, 22000));

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s4-chart", { opacity: 0, scale: 0.94, y: 50 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "cinemaSnap" }, 0.15);
    tl.fromTo(".s4-bar", { scaleY: 0, transformOrigin: "bottom center" }, { scaleY: 1, duration: 5.8, stagger: 0.16, ease: "power2.in" }, 0.45);
    tl.fromTo(".s4-act-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 6.2, ease: "power2.in" }, 0.5);
    tl.fromTo(".s4-rev-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 6.2, ease: "none" }, 0.5);

    // Quick editorial callout beats matching the 3 VO lines
    tl.fromTo(".s4-sub-1", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4 }, 0.35);
    tl.to(".s4-sub-1", { opacity: 0, duration: 0.3 }, 3.4);
    tl.fromTo(".s4-sub-2", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4 }, 3.7);
    tl.to(".s4-sub-2", { opacity: 0, duration: 0.3 }, 6.7);

    // Hard shutter freeze slam at 7.6s
    tl.to(".s4-bg-layer", { opacity: 0.34, scale: 0.97, duration: 0.25, ease: "cinemaWhip" }, FREEZE_AT);
    tl.fromTo(".s4-verdict-mask", { opacity: 0 }, { opacity: 1, duration: 0.2 }, FREEZE_AT);
    tl.fromTo(".s4-verdict-text", { scale: 1.18, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "cinemaSnap" }, FREEZE_AT + 0.08);
    tl.fromTo(".s4-verdict-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "cinemaSnap" }, FREEZE_AT + 0.35);
  }, []);

  return (
    <CinemaStage sceneCode="04" sceneTitle="ACTIVITY VS IMPACT" globalStartSec={29} fadeInFrames={5} fadeOutFrames={5}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Background surging noise layer (freezes hard at 7.6s) */}
        <div className="s4-bg-layer" style={{ position: "absolute", inset: 0 }}>
          {/* Diagonal monumental typography ticker wall */}
          <div
            style={{
              position: "absolute",
              inset: -260,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-around",
              transform: "rotate(-6deg)",
              opacity: 0.09,
              pointerEvents: "none",
            }}
          >
            {TICKER_ROWS.map((row, idx) => (
              <div
                key={idx}
                style={{
                  whiteSpace: "nowrap",
                  fontFamily: FONTS.display,
                  fontSize: 180,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: COLORS.white,
                  transform: `translateX(${((idx % 2 === 0 ? -1 : 1) * effT * 180) - 400}px)`,
                }}
              >
                {row.repeat(3)}
              </div>
            ))}
          </div>

          {/* Center monumental obsidian telemetry panel */}
          <MonolithSlab
            width={2960}
            height={1280}
            depth={70}
            accentEdge="top"
            className="s4-chart"
            style={{
              position: "absolute",
              left: 440,
              top: 430,
            }}
          >
            <div style={{ padding: 72, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {/* Header telemetry row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div style={{ display: "flex", gap: 110 }}>
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: 20, letterSpacing: "0.2em", color: COLORS.grey }}>
                      IMPRESSIONS (ILLUSTRATIVE)
                    </div>
                    <div style={{ fontFamily: FONTS.display, fontSize: 88, fontWeight: 700, color: COLORS.white, letterSpacing: "-0.03em", marginTop: 8 }}>
                      {impressions.toLocaleString("en-US")}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: 20, letterSpacing: "0.2em", color: COLORS.grey }}>
                      CLICKS (ILLUSTRATIVE)
                    </div>
                    <div style={{ fontFamily: FONTS.display, fontSize: 88, fontWeight: 700, color: COLORS.white, letterSpacing: "-0.03em", marginTop: 8 }}>
                      {clicks.toLocaleString("en-US")}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "monospace", fontSize: 22, letterSpacing: "0.22em", color: COLORS.red }}>
                    {frozen ? "■ FROZEN" : "● LIVE ACTIVITY"}
                  </div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 28, color: COLORS.grey, marginTop: 8 }}>
                    Revenue / Conversions: Flat
                  </div>
                </div>
              </div>

              {/* Chart visual */}
              <div style={{ position: "relative", height: 740, width: "100%" }}>
                {/* Skyrocketing activity bars */}
                <div style={{ position: "absolute", inset: "40px 20px 60px 20px", display: "flex", alignItems: "flex-end", gap: 36 }}>
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div
                      key={i}
                      className="s4-bar"
                      style={{
                        flex: 1,
                        height: `${12 + Math.pow(i / 17, 1.55) * 86}%`,
                        background: "rgba(255,255,255,0.14)",
                        borderTop: "2px solid rgba(255,255,255,0.45)",
                      }}
                    />
                  ))}
                </div>

                <svg viewBox="0 0 2800 740" width="100%" height={740} style={{ position: "absolute", inset: 0 }}>
                  {[120, 280, 440, 600].map((y) => (
                    <line key={y} x1={0} y1={y} x2={2800} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
                  ))}
                  <line x1={0} y1={680} x2={2800} y2={680} stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
                  <path
                    className="s4-act-line"
                    d="M 20 650 C 560 610, 980 460, 1480 330 C 1980 200, 2380 80, 2760 28"
                    fill="none"
                    stroke={COLORS.white}
                    strokeWidth={7}
                  />
                  <path
                    className="s4-rev-line"
                    d="M 20 612 L 2760 598"
                    fill="none"
                    stroke={COLORS.red}
                    strokeWidth={10}
                  />
                  <text x={2360} y={82} fill={COLORS.white} fontFamily="monospace" fontSize={26} letterSpacing="0.18em">
                    ACTIVITY ↑
                  </text>
                  <text x={2210} y={562} fill={COLORS.red} fontFamily="monospace" fontSize={28} fontWeight={700} letterSpacing="0.18em">
                    BUSINESS GROWTH —
                  </text>
                </svg>
              </div>
            </div>
          </MonolithSlab>

          {/* Subtle synchronized VO callout strip */}
          <div style={{ position: "absolute", left: 440, bottom: 250, fontFamily: FONTS.body, fontSize: 34, color: COLORS.softWhite }}>
            <span className="s4-sub-1" style={{ position: "absolute", whiteSpace: "nowrap" }}>
              More campaigns don’t automatically mean more customers.
            </span>
            <span className="s4-sub-2" style={{ position: "absolute", whiteSpace: "nowrap" }}>
              More content doesn’t necessarily build a stronger brand.
            </span>
          </div>
        </div>

        {/* Freeze-frame monumental brutalist verdict */}
        <div
          className="s4-verdict-mask"
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(9,9,9,0.42)",
            opacity: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 30,
          }}
        >
          <EditorialHeadline align="center" size={236} tracking="-0.045em" className="s4-verdict-text">
            More Activity{" "}
            <span style={{ color: COLORS.red, margin: "0 36px" }}>≠</span>{" "}
            More Growth
          </EditorialHeadline>
          <div
            className="s4-verdict-rule"
            style={{
              width: 900,
              height: 8,
              background: COLORS.red,
              marginTop: 56,
              transformOrigin: "center center",
            }}
          />
        </div>
      </div>
    </CinemaStage>
  );
};
