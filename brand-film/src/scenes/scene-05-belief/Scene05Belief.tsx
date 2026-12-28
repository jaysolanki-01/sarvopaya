import React from "react";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { Character } from "../../components/Character/Character";
import { DoodleLine } from "../../components/DoodleLine/DoodleLine";
import { EditorialHeadline, SystemEyebrow } from "../../components/Typography/EditorialText";
import { SceneFrame } from "../../components/Transitions/SceneFrame";

/**
 * SCENE 05 — THE CENTRAL BELIEF (40–46s · 180 frames @ 30fps)
 * Pure minimal composition. Character stands still. Thin red line draws across screen.
 * Bold kinetic typography places decisive weight on BUSINESS IMPACT IS WHAT MATTERS.
 */
export const Scene05Belief: React.FC = () => {
  const scopeRef = useSceneTimeline((tl) => {
    tl.fromTo(".s5-eyebrow", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.15);
    tl.fromTo(".s5-character", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.1);

    // Thin signature red line draws decisively across entire frame
    tl.fromTo(".s5-red-line", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.5, ease: "power3.inOut" }, 0.4);
    tl.fromTo(".s5-node", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" }, 1.6);

    // First statement (restrained)
    tl.fromTo(".s5-line-1", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.5);
    // Second statement (dominant emphasis)
    tl.fromTo(".s5-line-2", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, ease: "expo.out" }, 2.6);
    tl.fromTo(".s5-line-3", { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, ease: "expo.out" }, 2.82);

    // Transition cue: line stretches brighter into Scene 06
    tl.to(".s5-red-line", { strokeWidth: 9, duration: 0.9, ease: "power2.in" }, 5.1);
  }, []);

  return (
    <SceneFrame background={COLORS.black} fadeInFrames={10} fadeOutFrames={6}>
      <div ref={scopeRef} style={{ position: "absolute", inset: 0 }}>
        {/* Razor-sharp red horizontal narrative line cleanly between statements */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0 }}>
          <line x1={180} y1={1640} x2={3660} y2={1640} stroke={COLORS.grey} strokeWidth={2} strokeOpacity={0.25} />
          <DoodleLine
            d="M 980 840 L 3580 840"
            color={COLORS.red}
            strokeWidth={5}
            className="s5-red-line"
          />
          <circle className="s5-node" cx={980} cy={840} r={11} fill={COLORS.red} />
        </svg>

        {/* Still founder silhouette anchoring left */}
        <div className="s5-character" style={{ position: "absolute", left: 320, top: 938, zIndex: 10 }}>
          <Character pose="standing" surface="dark" height={762} />
        </div>

        {/* Clean editorial statement lockup */}
        <div style={{ position: "absolute", left: 980, right: 260, top: 470, zIndex: 10 }}>
          <SystemEyebrow className="s5-eyebrow" accentDot>
            Scene 05 · The Central Belief
          </SystemEyebrow>

          <div style={{ marginTop: 96 }}>
            <div
              className="s5-line-1"
              style={{
                fontFamily: FONTS.display,
                fontSize: 78,
                fontWeight: 500,
                letterSpacing: "0.02em",
                color: COLORS.grey,
                textTransform: "uppercase",
              }}
            >
              Activity is easy to measure.
            </div>
          </div>

          <div style={{ marginTop: 210 }}>
            <EditorialHeadline size={162} className="s5-line-2" tracking="-0.035em">
              Business Impact
            </EditorialHeadline>
            <EditorialHeadline size={162} className="s5-line-3" tracking="-0.035em" color={COLORS.red}>
              Is What Matters.
            </EditorialHeadline>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};
