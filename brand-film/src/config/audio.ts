export type SfxCue = {
  id: string;
  atSeconds: number;
  label: string;
  file: string;
  volume: number;
  scene: string;
};

/**
 * Audio integration manifest.
 * Flip `enabled` to `true` once real studio files are placed in `brand-film/assets/audio/`.
 * Voiceover always remains dominant over background music and SFX.
 */
export const AUDIO_CONFIG = {
  voiceover: {
    enabled: false,
    src: "audio/voiceover.wav",
    volume: 1.0,
    notes: "Mature, confident, calm, authoritative, neutral international English accent.",
  },
  music: {
    enabled: false,
    src: "audio/music.wav",
    volume: 0.28,
    duckedVolume: 0.16,
    notes: "Cinematic ambient opening -> controlled rhythmic build -> connected lift -> restrained resolve.",
  },
  sfxEnabled: false,
} as const;

export const SFX_CUES: SfxCue[] = [
  { id: "s01-draw", atSeconds: 0.3, label: "Pencil drawing horizon", file: "audio/sfx/pencil-draw.wav", volume: 0.32, scene: "01" },
  { id: "s01-assemble", atSeconds: 2.2, label: "Geometric shape assembly", file: "audio/sfx/shape-assemble.wav", volume: 0.28, scene: "01" },
  { id: "s02-trans", atSeconds: 8.0, label: "Transition to market", file: "audio/sfx/transition-whoosh.wav", volume: 0.26, scene: "02" },
  { id: "s02-tick", atSeconds: 11.2, label: "Market signal tick", file: "audio/sfx/digital-click.wav", volume: 0.2, scene: "02" },
  { id: "s03-panels", atSeconds: 18.0, label: "Workspace panels click", file: "audio/sfx/digital-click.wav", volume: 0.24, scene: "03" },
  { id: "s04-freeze", atSeconds: 37.8, label: "Freeze impact cut", file: "audio/sfx/transition-whoosh.wav", volume: 0.35, scene: "04" },
  { id: "s05-redline", atSeconds: 40.6, label: "Red line draw", file: "audio/sfx/pencil-draw.wav", volume: 0.34, scene: "05" },
  { id: "s06-connect", atSeconds: 49.5, label: "System lock-in assembly", file: "audio/sfx/shape-assemble.wav", volume: 0.34, scene: "06" },
  { id: "s07-gallery", atSeconds: 58.2, label: "Editorial cover slides", file: "audio/sfx/cover-slide.wav", volume: 0.25, scene: "07" },
  { id: "s08-milestone", atSeconds: 71.0, label: "Roadmap milestone tick", file: "audio/sfx/digital-click.wav", volume: 0.22, scene: "08" },
  { id: "s09-logo", atSeconds: 79.4, label: "Official logo resolve", file: "audio/sfx/brand-resolve.wav", volume: 0.45, scene: "09" },
];
