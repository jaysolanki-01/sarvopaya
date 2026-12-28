import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { CustomerGlyph } from "../../components/BusinessIcons/BusinessIcons";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

/**
 * SCENE 02 — THE CHANGING MARKET (8–17s · 270 frames @ 30fps)
 * Character stands at the center observing shifting trend lines, evolving customer
 * preferences, and entering competitor geometry with layered parallax.
 */
export const Scene02Market: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Gentle scanning gaze left/right synchronized with narration beats
  const headAngle = Math.sin(t * 1.15) * 4.5;
  const driftX = interpolate(frame, [0, 270], [-40, 40]);
  const pushScale = interpolate(frame, [0, 210, 270], [1.0, 1.04, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s2-horizon", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2 }, 0.1);
    tl.fromTo(".s2-trend-1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.6, ease: "power2.inOut" }, 0.2);
    tl.fromTo(".s2-trend-2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.8, ease: "power2.inOut" }, 0.5);
    tl.fromTo(".s2-trend-3", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.2, ease: "power2.inOut" }, 0.9);

    tl.fromTo(".s2-eyebrow", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.15);

    // Three sequential editorial statements synced strictly with narration
    tl.fromTo(".s2-stat-1", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.35);
    tl.to(".s2-stat-1", { y: -40, opacity: 0, duration: 0.5 }, 2.75);

    tl.fromTo(".s2-stat-2", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 3.05);
    tl.to(".s2-stat-2", { y: -40, opacity: 0, duration: 0.5 }, 5.65);

    tl.fromTo(".s2-stat-3", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 5.95);

    // Customer icons & shifting preference ring
    tl.fromTo(".s2-customer", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 }, 2.8);
    tl.to(".s2-pref-ring", { x: 272, duration: 1.4, ease: "power3.inOut" }, 4.2);

    // Competitor shapes entering flanks
    tl.fromTo(".s2-comp-l", { x: -380, opacity: 0 }, { x: 0, opacity: 0.85, duration: 1.4, stagger: 0.18, ease: "power3.out" }, 5.6);
    tl.fromTo(".s2-comp-r", { x: 380, opacity: 0 }, { x: 0, opacity: 0.85, duration: 1.4, stagger: 0.18, ease: "power3.out" }, 5.75);

    // Market signal cards
    tl.fromTo(".s2-signal", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.65, stagger: 0.2 }, 1.6);
    tl.to(".s2-signal", { y: -24, duration: 6.0, ease: "none" }, 2.3);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={10} fadeOutFrames={10}>
      <div
        ref={scopeRef}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${pushScale})`,
          transformOrigin: "50% 60%",
        }}
      >
        {/* Background parallax layer: abstract market trend lines */}
        <svg
          viewBox="0 0 3840 2160"
          width={3840}
          height={2160}
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${driftX * 1.4}px)`,
          }}
        >
          <path className="s2-horizon" d="M 160 1640 L 3680 1640" stroke={COLORS.grey} strokeWidth={2.5} strokeOpacity={0.5} fill="none" />
          <path
            className="s2-trend-1"
            d="M 0 1160 C 560 980, 920 1320, 1480 1060 C 2040 800, 2600 1240, 3840 860"
            fill="none"
            stroke={COLORS.white}
            strokeWidth={3}
            strokeOpacity={0.55}
          />
          <path
            className="s2-trend-2"
            d="M 0 1360 C 640 1200, 1280 940, 1920 1180 C 2560 1420, 3120 960, 3840 1080"
            fill="none"
            stroke={COLORS.grey}
            strokeWidth={2.4}
            strokeDasharray="10 12"
          />
          <path
            className="s2-trend-3"
            d="M 0 920 C 720 1140, 1340 680, 2080 940 C 2760 1180, 3260 720, 3840 620"
            fill="none"
            stroke={COLORS.red}
            strokeWidth={3.5}
            strokeOpacity={0.85}
          />
        </svg>

        {/* Competitor geometric monoliths (parallax midground) */}
        <svg
          viewBox="0 0 3840 2160"
          width={3840}
          height={2160}
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${-driftX * 0.7}px)`,
          }}
        >
          <polygon className="s2-comp-l" points="280,1640 420,980 680,1140 680,1640" fill="#161616" stroke={COLORS.grey} strokeWidth={2.5} />
          <polygon className="s2-comp-l" points="640,1640 740,1120 980,1240 980,1640" fill="#111111" stroke={COLORS.white} strokeWidth={2} strokeOpacity={0.55} />
          <polygon className="s2-comp-r" points="3560,1640 3420,920 3140,1120 3140,1640" fill="#161616" stroke={COLORS.grey} strokeWidth={2.5} />
          <polygon className="s2-comp-r" points="3180,1640 3080,1160 2860,1280 2860,1640" fill="#111111" stroke={COLORS.white} strokeWidth={2} strokeOpacity={0.55} />
        </svg>

        {/* Digital interface market signals */}
        {[
          { left: 460, top: 620, label: "DEMAND SHIFT" },
          { left: 2920, top: 640, label: "NEW ENTRANT" },
          { left: 680, top: 880, label: "CHANNEL NOISE" },
          { left: 2740, top: 900, label: "PRICE PRESSURE" },
        ].map((sig) => (
          <div
            key={sig.label}
            className="s2-signal"
            style={{
              position: "absolute",
              left: sig.left,
              top: sig.top,
              padding: "20px 30px",
              border: `1.5px solid ${COLORS.grey}`,
              background: "rgba(9,9,9,0.86)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span style={{ width: 10, height: 10, background: COLORS.red, display: "inline-block" }} />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "0.18em",
                color: COLORS.white,
              }}
            >
              {sig.label}
            </span>
          </div>
        ))}

        {/* Customer preference row (foreground cue) */}
        <div
          style={{
            position: "absolute",
            left: 1460,
            top: 1730,
            display: "flex",
            alignItems: "center",
            gap: 180,
            width: 920,
          }}
        >
          <div
            className="s2-pref-ring"
            style={{
              position: "absolute",
              left: 248,
              top: -24,
              width: 140,
              height: 140,
              border: `2.5px solid ${COLORS.red}`,
              borderRadius: "50%",
            }}
          />
          {["A", "B", "C", "D"].map((k, i) => (
            <div key={k} className="s2-customer" style={{ textAlign: "center" }}>
              <CustomerGlyph size={92} color={i === 1 || i === 2 ? COLORS.white : COLORS.grey} />
            </div>
          ))}
        </div>

        {/* Center hero character observing the changing market */}
        <div
          style={{
            position: "absolute",
            left: 1920 - 252,
            top: 938,
          }}
        >
          <Character pose="observing" surface="dark" height={762} headAngle={headAngle} />
        </div>

        {/* Top centered sequential editorial statements */}
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <SystemEyebrow className="s2-eyebrow" accentDot>
            Scene 02 · The Changing Market
          </SystemEyebrow>
          <div style={{ position: "relative", height: 150, width: "100%" }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <EditorialHeadline align="center" size={120} className="s2-stat-1">
                Markets Evolve.
              </EditorialHeadline>
            </div>
            <div style={{ position: "absolute", inset: 0 }}>
              <EditorialHeadline align="center" size={120} className="s2-stat-2">
                Expectations Change.
              </EditorialHeadline>
            </div>
            <div style={{ position: "absolute", inset: 0 }}>
              <EditorialHeadline align="center" size={120} className="s2-stat-3">
                Competition <span style={{ color: COLORS.red }}>Intensifies.</span>
              </EditorialHeadline>
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};
