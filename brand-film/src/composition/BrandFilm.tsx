import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../config/theme";
import { getSceneAtFrame, SCENES } from "../config/scenes";
import { AudioTrack } from "../audio/AudioTrack";
import { Scene01Vision } from "../scenes/scene-01-vision/Scene01Vision";
import { Scene02Market } from "../scenes/scene-02-market/Scene02Market";
import { Scene03Disconnected } from "../scenes/scene-03-disconnected/Scene03Disconnected";
import { Scene04Impact } from "../scenes/scene-04-impact/Scene04Impact";
import { Scene05Belief } from "../scenes/scene-05-belief/Scene05Belief";
import { Scene06Approach } from "../scenes/scene-06-approach/Scene06Approach";
import { Scene07Work } from "../scenes/scene-07-work/Scene07Work";
import { Scene08Execution } from "../scenes/scene-08-execution/Scene08Execution";
import { Scene09BrandReveal } from "../scenes/scene-09-brand-reveal/Scene09BrandReveal";

export const SCENE_COMPONENTS = [
  Scene01Vision,
  Scene02Market,
  Scene03Disconnected,
  Scene04Impact,
  Scene05Belief,
  Scene06Approach,
  Scene07Work,
  Scene08Execution,
  Scene09BrandReveal,
] as const;

export type BrandFilmProps = {
  /** Show synced voiceover caption bar during editorial review (off for final clean export) */
  showVoGuide?: boolean;
};

const VoiceoverGuideOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getSceneAtFrame(frame);
  const localSec = (frame - scene.startFrame) / fps;
  const activeCue = scene.cues.find(
    (c) => localSec >= c.atSeconds && localSec <= c.endSeconds
  );

  if (!activeCue) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 64,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      <div
        style={{
          padding: "20px 44px",
          background: "rgba(9,9,9,0.82)",
          border: `1.5px solid rgba(255,255,255,0.2)`,
          borderLeft: `6px solid ${COLORS.red}`,
          color: COLORS.white,
          fontFamily: FONTS.body,
          fontSize: 34,
          letterSpacing: "0.01em",
          maxWidth: 2600,
          textAlign: "center",
        }}
      >
        {activeCue.text}
      </div>
    </div>
  );
};

/**
 * Central master composition combining all 9 modular scenes (3840x2160 · 30fps · 85s).
 */
export const BrandFilm: React.FC<BrandFilmProps> = ({ showVoGuide = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {SCENES.map((scene, idx) => {
        const Component = SCENE_COMPONENTS[idx];
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationFrames}
            name={`${scene.code} — ${scene.title}`}
          >
            <Component />
          </Sequence>
        );
      })}
      <AudioTrack />
      {showVoGuide && <VoiceoverGuideOverlay />}
    </AbsoluteFill>
  );
};
