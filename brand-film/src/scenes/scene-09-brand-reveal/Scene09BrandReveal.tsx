import React from "react";
import { Img, staticFile } from "remotion";
import { BRAND_ASSETS, COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";

/**
 * SCENE 09 — THE BRAND REVEAL (V2 Cinema Edition · 79–85s · 180f)
 * Precision geometric laser aperture → shutter-unfolds the REAL unmodified
 * official Sarvopaya horizontal white wordmark + Sagittarius constellation S-mark.
 * Zero redrawing, crisp hold for lasting executive recognition.
 */
export const Scene09BrandReveal: React.FC = () => {
  const scopeRef = useSceneTimeline((tl) => {
    // 0.0–0.65s: Razor red vertical + horizontal lock-on aperture
    tl.fromTo(".s9-axis-v", { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: "cinemaWhip" }, 0.0);
    tl.fromTo(".s9-frame", { scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.65, ease: "cinemaSnap" }, 0.15);
    tl.to(".s9-axis-v", { opacity: 0, duration: 0.35, ease: "power2.out" }, 0.72);
    tl.to(".s9-frame", { opacity: 0, scale: 0.94, duration: 0.5, ease: "power2.out" }, 1.15);

    // 0.45–1.6s: Real official logo clip-path shutter unfold (zero redraw!)
    tl.fromTo(
      ".s9-logo-wrap",
      { clipPath: "inset(0 50% 0 50%)", scale: 1.08, opacity: 1 },
      { clipPath: "inset(0 0% 0 0%)", scale: 1, duration: 1.0, ease: "cinemaSnap" },
      0.55
    );

    // Subtle crisp red rule
    tl.fromTo(".s9-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: "cinemaSnap" }, 1.5);

    // Positioning & signature tagline synced strictly to VO
    tl.fromTo(".s9-pos", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "sarvopaya" }, 1.8);
    tl.fromTo(".s9-tag", { y: 42, opacity: 0, letterSpacing: "0.24em" }, { y: 0, opacity: 1, letterSpacing: "0.12em", duration: 0.85, ease: "sarvopaya" }, 3.1);
    tl.fromTo(".s9-url", { opacity: 0 }, { opacity: 0.55, duration: 0.6 }, 3.9);
  }, []);

  return (
    <CinemaStage sceneCode="09" sceneTitle="SARVOPAYA" globalStartSec={79} fadeInFrames={4} fadeOutFrames={0} showHud={false}>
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
        {/* Precision shutter lock-on axis & bracket frame */}
        <div
          className="s9-axis-v"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            width: 3,
            background: COLORS.red,
            transformOrigin: "center center",
            zIndex: 15,
          }}
        />
        <div
          className="s9-frame"
          style={{
            position: "absolute",
            width: 2240,
            height: 620,
            border: `1.5px solid rgba(255,255,255,0.28)`,
            pointerEvents: "none",
            zIndex: 12,
          }}
        />

        {/* Official unmodified Sarvopaya horizontal white logo (3564×719 RGBA) */}
        <div
          className="s9-logo-wrap"
          style={{
            position: "relative",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            clipPath: "inset(0 50% 0 50%)",
          }}
        >
          <Img
            src={staticFile(BRAND_ASSETS.logoWhite)}
            alt="Sarvopaya"
            style={{
              width: 2020,
              height: "auto",
              display: "block",
            }}
          />
        </div>

        {/* Single razor red divider */}
        <div
          className="s9-rule"
          style={{
            width: 260,
            height: 5,
            background: COLORS.red,
            marginTop: 76,
            marginBottom: 56,
            transformOrigin: "center center",
          }}
        />

        {/* Positioning line */}
        <div
          className="s9-pos"
          style={{
            fontFamily: FONTS.body,
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: COLORS.grey,
            textAlign: "center",
          }}
        >
          A Strategic Growth Partner For Ambitious Businesses.
        </div>

        {/* Signature tagline */}
        <div
          className="s9-tag"
          style={{
            fontFamily: FONTS.display,
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: COLORS.white,
            marginTop: 34,
            textAlign: "center",
          }}
        >
          Make The Audience <span style={{ color: COLORS.red }}>Move.</span>
        </div>

        {/* Subtle domain lock */}
        <div
          className="s9-url"
          style={{
            position: "absolute",
            bottom: 112,
            fontFamily: "monospace",
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: COLORS.grey,
          }}
        >
          SARVOPAYA.COM
        </div>
      </div>
    </CinemaStage>
  );
};
