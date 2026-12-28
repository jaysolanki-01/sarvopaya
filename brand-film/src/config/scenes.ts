import { VIDEO } from "./theme";

export type SceneId =
  | "scene-01-vision"
  | "scene-02-market"
  | "scene-03-disconnected"
  | "scene-04-impact"
  | "scene-05-belief"
  | "scene-06-approach"
  | "scene-07-work"
  | "scene-08-execution"
  | "scene-09-brand-reveal";

export type VoiceoverCue = {
  atSeconds: number;
  endSeconds: number;
  text: string;
};

export type SceneDefinition = {
  id: SceneId;
  index: number;
  code: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  startFrame: number;
  durationFrames: number;
  voiceover: string;
  cues: VoiceoverCue[];
  onScreenText: string[];
  characterPose: string;
};

function defineScene(
  def: Omit<SceneDefinition, "durationSec" | "startFrame" | "durationFrames">
): SceneDefinition {
  const durationSec = def.endSec - def.startSec;
  return {
    ...def,
    durationSec,
    startFrame: def.startSec * VIDEO.fps,
    durationFrames: durationSec * VIDEO.fps,
  };
}

export const SCENES: SceneDefinition[] = [
  defineScene({
    id: "scene-01-vision",
    index: 0,
    code: "01",
    title: "The Vision",
    startSec: 0,
    endSec: 8,
    voiceover:
      "Building a business takes vision. Scaling it takes more than ambition.",
    cues: [
      { atSeconds: 0.6, endSeconds: 3.6, text: "Building a business takes vision." },
      { atSeconds: 4.1, endSeconds: 7.4, text: "Scaling it takes more than ambition." },
    ],
    onScreenText: ["BUILDING TAKES VISION."],
    characterPose: "Working → Standing",
  }),
  defineScene({
    id: "scene-02-market",
    index: 1,
    code: "02",
    title: "The Changing Market",
    startSec: 8,
    endSec: 17,
    voiceover:
      "Markets evolve. Customer expectations change. Competition intensifies.",
    cues: [
      { atSeconds: 0.4, endSeconds: 2.8, text: "Markets evolve." },
      { atSeconds: 3.1, endSeconds: 5.9, text: "Customer expectations change." },
      { atSeconds: 6.1, endSeconds: 8.6, text: "Competition intensifies." },
    ],
    onScreenText: [
      "MARKETS EVOLVE.",
      "EXPECTATIONS CHANGE.",
      "COMPETITION INTENSIFIES.",
    ],
    characterPose: "Observing",
  }),
  defineScene({
    id: "scene-03-disconnected",
    index: 2,
    code: "03",
    title: "The Disconnected Approach",
    startSec: 17,
    endSec: 29,
    voiceover:
      "And as businesses grow, their marketing, creative and technology often evolve in separate directions.",
    cues: [
      {
        atSeconds: 0.6,
        endSeconds: 5.6,
        text: "And as businesses grow, their marketing, creative and technology",
      },
      {
        atSeconds: 5.6,
        endSeconds: 11.2,
        text: "often evolve in separate directions.",
      },
    ],
    onScreenText: ["EVERYTHING IS MOVING.", "NOTHING IS CONNECTED."],
    characterPose: "Working → Thinking",
  }),
  defineScene({
    id: "scene-04-impact",
    index: 3,
    code: "04",
    title: "Activity Versus Impact",
    startSec: 29,
    endSec: 40,
    voiceover:
      "More campaigns don't automatically mean more customers. More content doesn't necessarily build a stronger brand. And more technology doesn't guarantee better performance.",
    cues: [
      {
        atSeconds: 0.3,
        endSeconds: 3.7,
        text: "More campaigns don't automatically mean more customers.",
      },
      {
        atSeconds: 3.8,
        endSeconds: 7.2,
        text: "More content doesn't necessarily build a stronger brand.",
      },
      {
        atSeconds: 7.3,
        endSeconds: 10.6,
        text: "And more technology doesn't guarantee better performance.",
      },
    ],
    onScreenText: ["MORE ACTIVITY ≠ MORE GROWTH"],
    characterPose: "Observing → Thinking",
  }),
  defineScene({
    id: "scene-05-belief",
    index: 4,
    code: "05",
    title: "The Central Belief",
    startSec: 40,
    endSec: 46,
    voiceover:
      "Activity is easy to measure. Business impact is what matters.",
    cues: [
      { atSeconds: 0.3, endSeconds: 2.6, text: "Activity is easy to measure." },
      { atSeconds: 2.9, endSeconds: 5.6, text: "Business impact is what matters." },
    ],
    onScreenText: [
      "ACTIVITY IS EASY TO MEASURE.",
      "BUSINESS IMPACT IS WHAT MATTERS.",
    ],
    characterPose: "Standing (Still)",
  }),
  defineScene({
    id: "scene-06-approach",
    index: 5,
    code: "06",
    title: "The Sarvopaya Approach",
    startSec: 46,
    endSec: 57,
    voiceover:
      "At Sarvopaya, we approach growth differently. We bring strategy, creative, performance and technology together — under one connected approach.",
    cues: [
      {
        atSeconds: 0.4,
        endSeconds: 3.8,
        text: "At Sarvopaya, we approach growth differently.",
      },
      {
        atSeconds: 4.0,
        endSeconds: 10.4,
        text: "We bring strategy, creative, performance and technology together — under one connected approach.",
      },
    ],
    onScreenText: ["ONE CONNECTED APPROACH."],
    characterPose: "Observing → Pointing",
  }),
  defineScene({
    id: "scene-07-work",
    index: 6,
    code: "07",
    title: "The Work Behind Growth",
    startSec: 57,
    endSec: 69,
    voiceover:
      "From building distinctive brands and creating demand, to acquiring customers, improving digital experiences and optimising performance.",
    cues: [
      {
        atSeconds: 0.4,
        endSeconds: 4.8,
        text: "From building distinctive brands and creating demand,",
      },
      {
        atSeconds: 5.0,
        endSeconds: 11.4,
        text: "to acquiring customers, improving digital experiences and optimising performance.",
      },
    ],
    onScreenText: [
      "Brand Strategy",
      "Brand Identity",
      "Campaign Creative",
      "Performance Report",
      "SEO & Visibility",
      "Website Design",
      "Digital Experience",
    ],
    characterPose: "Walking",
  }),
  defineScene({
    id: "scene-08-execution",
    index: 7,
    code: "08",
    title: "Purposeful Execution",
    startSec: 69,
    endSec: 79,
    voiceover:
      "Every initiative starts with understanding the business, identifying opportunities and executing with purpose. We're not here to add more activity to your business. We're here to make every effort count.",
    cues: [
      {
        atSeconds: 0.3,
        endSeconds: 5.0,
        text: "Every initiative starts with understanding the business, identifying opportunities and executing with purpose.",
      },
      {
        atSeconds: 5.2,
        endSeconds: 7.4,
        text: "We're not here to add more activity to your business.",
      },
      {
        atSeconds: 7.5,
        endSeconds: 9.7,
        text: "We're here to make every effort count.",
      },
    ],
    onScreenText: [
      "UNDERSTAND.",
      "IDENTIFY.",
      "EXECUTE WITH PURPOSE.",
      "MAKE EVERY EFFORT COUNT.",
    ],
    characterPose: "Walking → Pointing",
  }),
  defineScene({
    id: "scene-09-brand-reveal",
    index: 8,
    code: "09",
    title: "The Brand Reveal",
    startSec: 79,
    endSec: 85,
    voiceover:
      "Sarvopaya. A strategic growth partner for ambitious businesses. Make the Audience Move.",
    cues: [
      { atSeconds: 0.4, endSeconds: 1.4, text: "Sarvopaya." },
      {
        atSeconds: 1.5,
        endSeconds: 4.1,
        text: "A strategic growth partner for ambitious businesses.",
      },
      { atSeconds: 4.2, endSeconds: 5.7, text: "Make the Audience Move." },
    ],
    onScreenText: [
      "SARVOPAYA",
      "A STRATEGIC GROWTH PARTNER FOR AMBITIOUS BUSINESSES.",
      "MAKE THE AUDIENCE MOVE.",
    ],
    characterPose: "Exit → Official Logo Hold",
  }),
];

export const TOTAL_FRAMES = VIDEO.totalFrames;
export function getSceneAtFrame(frame: number): SceneDefinition {
  const clamped = Math.max(0, Math.min(frame, TOTAL_FRAMES - 1));
  return (
    SCENES.find(
      (s) => clamped >= s.startFrame && clamped < s.startFrame + s.durationFrames
    ) ?? SCENES[SCENES.length - 1]
  );
}
