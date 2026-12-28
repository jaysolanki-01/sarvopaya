export const VIDEO = {
  width: 3840,
  height: 2160,
  fps: 30,
  totalSeconds: 85,
  get totalFrames() {
    return this.totalSeconds * this.fps; // 2550 frames
  },
} as const;

export const COLORS = {
  black: "#090909",
  white: "#FFFFFF",
  red: "#ED2830",
  grey: "#929292",
  // Restrained architectural neutral tones derived strictly from the 4-color identity
  charcoal: "#141414",
  graphite: "#1F1F1F",
  slateLine: "#2C2C2C",
  softWhite: "#E6E6E6",
} as const;

export const FONTS = {
  display: "'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  body: "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif",
} as const;

export const BRAND_ASSETS = {
  logoWhite: "brand/Logo_white.png", // 3564x719 high-res master
  logoBlack: "brand/Logo_black.png", // 3564x719 high-res master
  logoWhiteUpload: "brand/Asset_3@4x-8.png", // 2000x403 uploaded backup
  logoBlackUpload: "brand/Asset_4@4x-8.png", // 2000x403 uploaded backup
  iconMark: "brand/icon_mark.png", // 748x719 RGBA S-mark with red Sagittarius circle
} as const;

export const EASE = {
  cinematicOut: "power3.out",
  cinematicInOut: "power3.inOut",
  editorial: "expo.out",
  mechanical: "power2.inOut",
  precise: "power4.out",
  linear: "none",
} as const;
