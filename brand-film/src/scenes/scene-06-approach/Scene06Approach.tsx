import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { NetworkSystem } from "../../components/NetworkSystem/NetworkSystem";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

/**
 * SCENE 06 — THE SARVOPAYA APPROACH (46–57s · 330 frames @ 30fps)
 * The red line branches into one coordinated geometric system linking
 * STRATEGY, CREATIVE, PERFORMANCE, and TECHNOLOGY around one central nexus.
 */
export const Scene06Approach: React.FC = () => {
  const frame = useCurrentFrame();
  const pose = frame < 150 ? "observing" : "pointing";

  // Smooth zoom-through camera travel into Scene 07's 3D editorial gallery
  const zoomThrough = interpolate(frame, [0, 260, 330], [1, 1.03, 1.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s6-eyebrow", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.2);

    // Central spine / red line continues from Scene 05
    tl.fromTo(".s6-spine", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.2, ease: "power3.inOut" }, 0.0);

    // Central nexus locks in first
    tl.fromTo(".net-nexus", { scale: 0, opacity: 0, svgOrigin: "1920 1010" }, { scale: 1, opacity: 1, duration: 0.85, ease: "expo.out" }, 0.9);
    tl.fromTo(".net-ring", { opacity: 0, scale: 0.72, svgOrigin: "1920 1010" }, { opacity: 1, scale: 1, duration: 1.2, stagger: 0.15, ease: "power3.out" }, 1.2);

    // Red spokes draw outward simultaneously connecting all 4 disciplines
    tl.fromTo(".net-spoke", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.35, stagger: 0.18, ease: "power3.inOut" }, 1.8);
    tl.fromTo(".net-node", { opacity: 0, scale: 0.92, transformOrigin: "center center" }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }, 2.7);
    tl.fromTo(".net-link-sub", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" }, 3.8);

    // Subtle slow orbit pulse on ring once connected — locked strictly to center nexus
    tl.to(".net-ring", { rotation: 28, duration: 6.0, ease: "none", svgOrigin: "1920 1010" }, 3.5);

    // Editorial headline locks at bottom
    tl.fromTo(".s6-headline", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out" }, 5.0);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={8} fadeOutFrames={10}>
      <div
        ref={scopeRef}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomThrough})`,
          transformOrigin: "50% 47%",
        }}
      >
        {/* Continuing red horizon spine from Scene 05 */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <path
            className="s6-spine"
            d="M 0 1010 L 3840 1010"
            stroke={COLORS.red}
            strokeWidth={3}
            strokeOpacity={0.35}
            fill="none"
          />
        </svg>

        {/* Connected 4-discipline growth system */}
        <NetworkSystem showLabels />

        {/* Founder lower-left observing/pointing to unified system */}
        <div style={{ position: "absolute", left: 260, top: 1120 }}>
          <Character pose={pose} surface="dark" height={680} />
        </div>

        {/* Eyebrow top center */}
        <div style={{ position: "absolute", top: 140, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <SystemEyebrow className="s6-eyebrow" accentDot>
            Scene 06 · The Sarvopaya Approach
          </SystemEyebrow>
        </div>

        {/* Dominant bottom statement */}
        <div style={{ position: "absolute", bottom: 130, left: 0, right: 0 }}>
          <EditorialHeadline align="center" size={118} className="s6-headline">
            One <span style={{ color: COLORS.red }}>Connected</span> Approach.
          </EditorialHeadline>
        </div>
      </div>
    </SceneFrame>
  );
};
