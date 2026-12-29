import React from "react";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

/**
 * SCENE 05 — THE CENTRAL BELIEF (V2 Cinema Edition · 40–46s · 180f)
 * Unforgettable high-fashion editorial polarity split:
 * Pure #FFFFFF minimalist canvas ("ACTIVITY IS EASY TO MEASURE.") sliced cleanly
 * by a blazing #ED2830 laser wipe into pure #090909 obsidian black bearing
 * monumental BUSINESS IMPACT IS WHAT MATTERS.
 */
export const Scene05Belief: React.FC = () => {
  const scopeRef = useSceneTimeline((tl) => {
    // Beat 1 on stark editorial white
    tl.fromTo(".s5-w-text", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "sarvopaya" }, 0.2);
    tl.fromTo(".s5-w-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "cinemaSnap" }, 0.55);

    // Dramatic red razor blade sweeps horizontally -> reveals pure black half & dominance
    tl.fromTo(
      ".s5-dark-curtain",
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "cinemaWhip" },
      2.35
    );
    tl.fromTo(
      ".s5-razor",
      { y: 1080, opacity: 1 },
      { y: -1080, duration: 0.8, ease: "cinemaWhip" },
      2.35
    );
    tl.to(".s5-razor", { opacity: 0, duration: 0.2 }, 3.15);

    // Beat 2: Monumental authoritative statement on pure black
    tl.fromTo(".s5-b-1", { y: 180, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "sarvopaya" }, 2.75);
    tl.fromTo(".s5-b-2", { y: 180, opacity: 0 }, { y: 0, opacity: 1, duration: 0.78, ease: "sarvopaya" }, 2.95);
    tl.fromTo(".s5-spine", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "cinemaSnap" }, 3.55);
  }, []);

  return (
    <CinemaStage background={COLORS.white} sceneCode="05" sceneTitle="THE CENTRAL BELIEF" globalStartSec={40} fadeInFrames={4} fadeOutFrames={5} lightKey={false} showHud={false}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Layer 1: Stark Swiss White Editorial Canvas */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: COLORS.white,
            color: COLORS.black,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontFamily: "monospace", fontSize: 24, fontWeight: 700, letterSpacing: "0.28em", color: COLORS.grey, marginBottom: 40 }}>
            05 / THE CENTRAL BELIEF
          </div>
          <EditorialHeadline align="center" size={142} color={COLORS.black} tracking="-0.035em" className="s5-w-text">
            Activity Is Easy To Measure.
          </EditorialHeadline>
          <div
            className="s5-w-bar"
            style={{
              width: 320,
              height: 6,
              background: COLORS.black,
              marginTop: 52,
              transformOrigin: "left center",
            }}
          />
        </div>

        {/* Layer 2: Pure #090909 Obsidian Reveal Curtain */}
        <div
          className="s5-dark-curtain"
          style={{
            position: "absolute",
            inset: 0,
            background: COLORS.black,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            clipPath: "inset(100% 0% 0% 0%)",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.3em",
              color: COLORS.grey,
              textTransform: "uppercase",
              marginBottom: 48,
            }}
          >
            Activity is easy to measure.
          </div>
          <EditorialHeadline align="center" size={236} tracking="-0.045em" className="s5-b-1">
            Business Impact
          </EditorialHeadline>
          <EditorialHeadline align="center" size={236} tracking="-0.045em" color={COLORS.red} className="s5-b-2">
            Is What Matters.
          </EditorialHeadline>
          <div
            className="s5-spine"
            style={{
              width: 2400,
              height: 6,
              background: COLORS.red,
              marginTop: 84,
              transformOrigin: "center center",
            }}
          />
        </div>

        {/* Razor red laser wiper blade */}
        <div
          className="s5-razor"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1080,
            height: 10,
            background: COLORS.red,
            zIndex: 20,
          }}
        />
      </div>
    </CinemaStage>
  );
};
