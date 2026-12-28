import React from "react";
import { Img, staticFile } from "remotion";
import { BRAND_ASSETS, COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

/**
 * SCENE 09 — THE BRAND REVEAL (79–85s · 180 frames @ 30fps)
 * Pure black (#090909). Red geometric line converges and unveils the REAL official
 * Sarvopaya logo (Logo_white.png, 3564×719 RGBA — never redrawn or invented).
 * Dignified, minimal hold for brand recognition.
 */
export const Scene09BrandReveal: React.FC = () => {
  const scopeRef = useSceneTimeline((tl) => {
    // Red geometric line sweeps inward and vanishes cleanly as the real logo divider emerges
    tl.fromTo(".s9-lead-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.0, ease: "power3.inOut" }, 0.0);
    tl.to(".s9-lead-line", { drawSVG: "44% 56%", opacity: 0, duration: 0.7, ease: "power3.out" }, 1.15);
    tl.fromTo(".s9-red-arc", { drawSVG: "0%", opacity: 1 }, { drawSVG: "100%", duration: 0.9, ease: "power3.inOut" }, 0.55);
    tl.to(".s9-red-arc", { opacity: 0, duration: 0.55, ease: "power2.out" }, 1.45);

    // Reveal REAL official Sarvopaya wordmark + S-mark
    tl.fromTo(
      ".s9-logo",
      { opacity: 0, scale: 0.95, y: 28 },
      { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: "expo.out" },
      1.2
    );

    // Subtle red accent rule beneath logo
    tl.fromTo(".s9-divider", { scaleX: 0 }, { scaleX: 1, duration: 0.85, ease: "power3.out" }, 1.85);

    // Positioning statement & signature tagline synced strictly to VO
    tl.fromTo(
      ".s9-positioning",
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
      2.15
    );
    tl.fromTo(
      ".s9-tagline",
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.9, ease: "expo.out" },
      3.55
    );
    tl.fromTo(
      ".s9-url",
      { opacity: 0 },
      { opacity: 0.6, duration: 0.8 },
      4.2
    );
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={8} fadeOutFrames={0}>
      <div
        ref={scopeRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Red geometric convergence line leading into official mark */}
        <svg
          viewBox="0 0 3840 2160"
          width={3840}
          height={2160}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <path
            className="s9-lead-line"
            d="M 0 1080 L 3840 1080"
            stroke={COLORS.red}
            strokeWidth={5}
            fill="none"
          />
          <path
            className="s9-red-arc"
            d="M 1180 860 C 1480 860, 1480 1080, 1920 1080 C 2360 1080, 2360 1300, 2660 1300"
            stroke={COLORS.red}
            strokeWidth={5}
            fill="none"
          />
        </svg>

        {/* Official unmodified Sarvopaya horizontal white logo asset (3564×719) */}
        <div
          className="s9-logo"
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Img
            src={staticFile(BRAND_ASSETS.logoWhite)}
            alt="Sarvopaya"
            style={{
              width: 1960,
              height: "auto",
              display: "block",
            }}
          />
        </div>

        {/* Minimal red architectural divider */}
        <div
          className="s9-divider"
          style={{
            width: 240,
            height: 5,
            background: COLORS.red,
            marginTop: 72,
            marginBottom: 54,
            transformOrigin: "center center",
          }}
        />

        {/* Positioning line */}
        <div
          className="s9-positioning"
          style={{
            fontFamily: FONTS.body,
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: COLORS.grey,
            textAlign: "center",
          }}
        >
          A Strategic Growth Partner For Ambitious Businesses.
        </div>

        {/* Signature brand tagline */}
        <div
          className="s9-tagline"
          style={{
            fontFamily: FONTS.display,
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: COLORS.white,
            marginTop: 34,
            textAlign: "center",
          }}
        >
          Make The Audience <span style={{ color: COLORS.red }}>Move.</span>
        </div>

        {/* Subtle editorial domain anchor */}
        <div
          className="s9-url"
          style={{
            position: "absolute",
            bottom: 110,
            fontFamily: FONTS.body,
            fontSize: 24,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: COLORS.grey,
          }}
        >
          sarvopaya.com
        </div>
      </div>
    </SceneFrame>
  );
};
