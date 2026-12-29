import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { AUDIO_CONFIG, SFX_CUES } from "../config/audio";

/**
 * Audio synchronization layer.
 * Safely dormant until final studio audio files are dropped into `assets/audio/`
 * and enabled in `src/config/audio.ts`. Voiceover remains dominant over music & SFX.
 */
export const AudioTrack: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      {AUDIO_CONFIG.voiceover.enabled && (
        <Audio
          src={staticFile(AUDIO_CONFIG.voiceover.src)}
          volume={AUDIO_CONFIG.voiceover.volume}
        />
      )}

      {AUDIO_CONFIG.music.enabled && (
        <Audio
          src={staticFile(AUDIO_CONFIG.music.src)}
          volume={
            AUDIO_CONFIG.voiceover.enabled
              ? AUDIO_CONFIG.music.duckedVolume
              : AUDIO_CONFIG.music.volume
          }
        />
      )}

      {AUDIO_CONFIG.sfxEnabled &&
        SFX_CUES.map((cue) => (
          <Sequence
            key={cue.id}
            from={Math.round(cue.atSeconds * fps)}
            name={`SFX: ${cue.label}`}
          >
            <Audio src={staticFile(cue.file)} volume={cue.volume} />
          </Sequence>
        ))}
    </>
  );
};
