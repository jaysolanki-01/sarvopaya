import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { DoodleLine } from "../../components/DoodleLine/DoodleLine";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

/**
 * SCENE 01 — THE VISION (0–8s · 240 frames @ 30fps)
 * Pure black opening → thin white line draws across horizon →
 * founder enters & constructs geometric business environment →
 * camera pulls back to reveal full landscape.
 */
export const Scene01Vision: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Smooth deterministic stride while entering (0.7s -> 2.7s), settling into standing/working
  const isWalking = t >= 0.7 && t < 2.7;
  const pose = isWalking ? "walking" : t < 5.6 ? "working" : "standing";
  const stridePhase = isWalking ? (t - 0.7) * Math.PI * 2.2 : 0;

  const cameraScale = interpolate(frame, [0, 120, 240], [1.14, 1.04, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s1-horizon", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.5, ease: "power2.inOut" }, 0.25);
    tl.fromTo(".s1-grid", { opacity: 0 }, { opacity: 0.28, duration: 1.4, ease: "power2.out" }, 0.9);

    tl.fromTo(
      ".s1-character",
      { x: -420, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.9, ease: "power3.out" },
      0.7
    );

    // Architectural buildings & storefront draw in staggered sequence
    tl.fromTo(".s1-build-1", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "power2.inOut", stagger: 0.14 }, 1.6);
    tl.fromTo(".s1-build-2", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.3, ease: "power2.inOut", stagger: 0.12 }, 2.1);
    tl.fromTo(".s1-store", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.3, ease: "power2.inOut", stagger: 0.1 }, 2.5);
    tl.fromTo(".s1-screen", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2, ease: "power2.inOut", stagger: 0.1 }, 2.9);
    tl.fromTo(".s1-chart", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.4, ease: "power3.out" }, 3.3);
    tl.fromTo(".s1-accent-dot", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.12 }, 4.2);

    // Typography reveal synced with voiceover
    tl.fromTo(".s1-eyebrow", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.1);
    tl.fromTo(".s1-headline", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, ease: "expo.out" }, 1.5);
    tl.fromTo(".s1-subline", { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "power3.out" }, 2.2);
    tl.fromTo(".s1-subtext", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 4.2);

    // Gentle expansion cue heading into Scene 02
    tl.to(".s1-env", { scale: 1.06, opacity: 0.85, duration: 1.1, ease: "power2.in" }, 6.9);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={6} fadeOutFrames={10}>
      <div
        ref={scopeRef}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: "50% 58%",
        }}
      >
        {/* Architectural SVG environment */}
        <svg
          className="s1-env"
          viewBox="0 0 3840 2160"
          width={3840}
          height={2160}
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Subtle architectural blueprint grid */}
          <g className="s1-grid" opacity={0}>
            {[640, 1280, 1920, 2560, 3200].map((x) => (
              <line key={`v-${x}`} x1={x} y1={240} x2={x} y2={1660} stroke={COLORS.grey} strokeWidth={1} strokeOpacity={0.28} strokeDasharray="6 14" />
            ))}
            {[540, 920, 1300].map((y) => (
              <line key={`h-${y}`} x1={260} y1={y} x2={3580} y2={y} stroke={COLORS.grey} strokeWidth={1} strokeOpacity={0.22} strokeDasharray="6 14" />
            ))}
          </g>

          {/* Thin white horizon line drawing across the black screen */}
          <DoodleLine d="M 180 1640 L 3660 1640" strokeWidth={4} className="s1-horizon" />

          {/* Building tower 1 */}
          <DoodleLine d="M 1360 1640 V 880 H 1680 V 1640" strokeWidth={3.5} className="s1-build-1" />
          <DoodleLine d="M 1420 980 H 1620 M 1420 1080 H 1620 M 1420 1180 H 1620 M 1420 1280 H 1620 M 1420 1380 H 1620" strokeWidth={2} color={COLORS.grey} className="s1-build-1" />

          {/* Tall headquarters building */}
          <DoodleLine d="M 1720 1640 V 640 H 2080 V 1640" strokeWidth={4} className="s1-build-2" />
          <DoodleLine d="M 1780 760 H 1890 V 860 H 1780 Z M 1920 760 H 2020 V 860 H 1920 Z" strokeWidth={2.2} color={COLORS.grey} className="s1-build-2" />
          <DoodleLine d="M 1780 940 H 2020 M 1780 1040 H 2020 M 1780 1140 H 2020 M 1780 1240 H 2020 M 1780 1340 H 2020" strokeWidth={2} color={COLORS.grey} className="s1-build-2" />

          {/* Modern storefront */}
          <DoodleLine d="M 2130 1640 V 1260 H 2610 V 1640" strokeWidth={3.5} className="s1-store" />
          <DoodleLine d="M 2110 1260 L 2150 1180 H 2590 L 2630 1260" strokeWidth={3} className="s1-store" />
          <DoodleLine d="M 2190 1640 V 1370 H 2360 V 1640" strokeWidth={2.5} color={COLORS.grey} className="s1-store" />
          <DoodleLine d="M 2410 1370 H 2550 V 1500 H 2410 Z" strokeWidth={2.5} color={COLORS.grey} className="s1-store" />

          {/* Floating digital interface screen */}
          <DoodleLine d="M 2690 880 H 3160 V 1200 H 2690 Z" strokeWidth={3.2} className="s1-screen" />
          <DoodleLine d="M 2690 950 H 3160" strokeWidth={2} color={COLORS.grey} className="s1-screen" />
          <DoodleLine d="M 2740 1020 H 2940 M 2740 1070 H 2880 M 2740 1120 H 3020" strokeWidth={2.4} color={COLORS.grey} className="s1-screen" />

          {/* Growth chart ascending */}
          <DoodleLine d="M 2730 1560 H 3360 M 2730 1560 V 1290" strokeWidth={2.6} color={COLORS.grey} className="s1-screen" />
          <DoodleLine
            d="M 2760 1520 L 2900 1470 L 3030 1490 L 3190 1380 L 3340 1300"
            strokeWidth={5}
            color={COLORS.red}
            className="s1-chart"
          />

          {/* Subtle red focal anchor nodes */}
          <circle className="s1-accent-dot" cx={3340} cy={1300} r={12} fill={COLORS.red} />
          <circle className="s1-accent-dot" cx={1900} cy={640} r={9} fill={COLORS.red} />
          <circle className="s1-accent-dot" cx={2690} cy={880} r={8} fill={COLORS.red} />
        </svg>

        {/* Canonical geometric business-owner character */}
        <div
          className="s1-character"
          style={{
            position: "absolute",
            left: 720,
            top: 938,
          }}
        >
          <Character pose={pose} surface="dark" height={762} stridePhase={stridePhase} />
        </div>

        {/* Left-aligned editorial typography */}
        <div style={{ position: "absolute", left: 260, top: 230, maxWidth: 1400 }}>
          <SystemEyebrow className="s1-eyebrow" accentDot>
            Scene 01 · The Vision
          </SystemEyebrow>
          <div style={{ marginTop: 32 }}>
            <EditorialHeadline size={126} className="s1-headline">
              Building Takes Vision.
            </EditorialHeadline>
          </div>
          <div
            className="s1-subline"
            style={{
              height: 6,
              width: 220,
              background: COLORS.red,
              marginTop: 40,
              transformOrigin: "left center",
            }}
          />
          <div
            className="s1-subtext"
            style={{
              fontFamily: FONTS.body,
              fontSize: 40,
              color: COLORS.grey,
              marginTop: 32,
              letterSpacing: "0.02em",
            }}
          >
            Scaling it takes more than ambition.
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};
