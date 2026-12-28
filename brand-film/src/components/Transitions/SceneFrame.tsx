import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../config/theme";

type SceneFrameProps = {
  background?: string;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  children: React.ReactNode;
};

/**
 * Shared 3840x2160 scene canvas with subtle controlled fade envelopes
 * so hard scene boundaries remain cinematic and free of blank flashes.
 */
export const SceneFrame: React.FC<SceneFrameProps> = ({
  background = COLORS.black,
  fadeInFrames = 8,
  fadeOutFrames = 8,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacityIn =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const opacityOut =
    fadeOutFrames > 0
      ? interpolate(
          frame,
          [durationInFrames - fadeOutFrames, durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ opacity: Math.min(opacityIn, opacityOut) }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
