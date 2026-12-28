import React from "react";
import { COLORS } from "../../config/theme";

export type CharacterPose =
  | "front"
  | "side"
  | "three-quarter"
  | "standing"
  | "walking"
  | "thinking"
  | "observing"
  | "pointing"
  | "working";

export type CharacterProps = {
  pose: CharacterPose;
  /** "dark" renders on #090909 background; "light" renders on #FFFFFF background */
  surface?: "dark" | "light";
  /** Uniform pixel height in 4K coordinate space */
  height?: number;
  /** Flip horizontally to face left */
  flipX?: boolean;
  /** Show strategic #ED2830 lapel/axis micro-accent */
  accent?: boolean;
  /** Deterministic stride phase in radians for walking pose */
  stridePhase?: number;
  /** Deterministic head rotation delta in degrees */
  headAngle?: number;
  /** Additional SVG className for GSAP targeting */
  className?: string;
  style?: React.CSSProperties;
  id?: string;
};

/**
 * Canonical Sarvopaya Geometric Business-Owner Character ("The Founder").
 * Locked 240×360 viewBox · 7.0 head-heights · 32×40u head · 64u shoulders · 2.0u stroke.
 * Visually identical across all 9 scenes — never redesigned per scene.
 */
export const Character: React.FC<CharacterProps> = ({
  pose,
  surface = "dark",
  height = 760,
  flipX = false,
  accent = true,
  stridePhase = 0,
  headAngle = 0,
  className = "",
  style,
  id,
}) => {
  const isDark = surface === "dark";
  const fg = isDark ? COLORS.white : COLORS.black;
  const fill = isDark ? "#111111" : COLORS.black;
  const muted = COLORS.grey;
  const lapel = COLORS.white;
  const red = COLORS.red;
  const width = (height * 240) / 360;

  // Deterministic stride transforms when walking
  const legSwing = Math.sin(stridePhase) * 18;
  const armSwing = Math.sin(stridePhase) * -14;
  const walkBob = Math.abs(Math.sin(stridePhase)) * -4.5;

  const renderBody = () => {
    switch (pose) {
      case "front":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="96" y="206" width="18" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="126" y="206" width="18" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M94 320 H116 V329 H94 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M124 320 H146 V329 H124 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="74" y="106" width="14" height="94" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="152" y="106" width="14" height="94" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="76" y="200" width="10" height="12" rx="2" fill={fg} />
            <rect x="154" y="200" width="10" height="12" rx="2" fill={fg} />
            <path d="M88 102 H152 L147 206 H93 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="108,102 120,148 132,102" fill={lapel} />
            <line x1="120" y1="148" x2="120" y2="206" stroke={fg} strokeWidth="1.6" />
            {accent && <circle cx="137" cy="122" r="3" fill={red} />}
            <rect x="115" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 120 90)`}>
              <rect x="104" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="112" y1="68" x2="128" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "side":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="106" y="206" width="17" height="114" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M106 320 H134 V329 H106 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            <rect x="112" y="206" width="18" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M112 320 H144 L146 329 H112 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M102 102 H136 L139 206 H104 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polyline points="122,102 135,120 132,126" fill="none" stroke={fg} strokeWidth="1.8" />
            {accent && <circle cx="129" cy="126" r="2.8" fill={red} />}
            <rect x="113" y="110" width="14" height="90" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="115" y="200" width="10" height="12" rx="2" fill={fg} />
            <rect x="114" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 120 90)`}>
              <path
                d="M106 58 Q106 50 116 50 H126 Q134 50 134 58 V74 L137 78 L134 80 V84 Q134 90 124 90 H114 Q106 90 106 82 Z"
                fill={fill}
                stroke={fg}
                strokeWidth="2.2"
              />
              <line x1="124" y1="68" x2="133" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "three-quarter":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="122" y="206" width="17" height="114" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M122 320 H150 V329 H122 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            <rect x="96" y="206" width="19" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M96 320 H127 V329 H96 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="142" y="108" width="12" height="88" rx="2" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M88 102 H148 L143 206 H92 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="116,102 128,148 139,102" fill={lapel} />
            <line x1="128" y1="148" x2="127" y2="206" stroke={fg} strokeWidth="1.6" />
            {accent && <line x1="100" y1="144" x2="112" y2="144" stroke={red} strokeWidth="3.2" />}
            <rect x="78" y="108" width="14" height="92" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="80" y="200" width="10" height="12" rx="2" fill={fg} />
            <rect x="113" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 119 90)`}>
              <rect x="103" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="118" y1="68" x2="132" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "standing":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M97 206 L94 320 H112 L114 206 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M126 206 L128 320 H146 L143 206 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M92 320 H113 V329 H92 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M127 320 H148 V329 H127 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M88 102 H152 L147 206 H93 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="108,102 120,148 132,102" fill={lapel} />
            <line x1="120" y1="148" x2="120" y2="206" stroke={fg} strokeWidth="1.6" />
            {accent && <line x1="120" y1="104" x2="120" y2="142" stroke={red} strokeWidth="2.6" />}
            <path d="M77 106 L89 106 L87 198 L74 198 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M151 106 L163 106 L166 198 L153 198 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="75" y="198" width="10" height="12" rx="2" fill={fg} />
            <rect x="155" y="198" width="10" height="12" rx="2" fill={fg} />
            <rect x="115" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 120 90)`}>
              <rect x="104" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="112" y1="68" x2="128" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "walking":
        return (
          <g transform={`translate(0 ${walkBob})`} strokeLinejoin="round" strokeLinecap="round">
            <g transform={`rotate(${-legSwing} 120 206)`}>
              <rect x="112" y="206" width="16" height="112" fill="none" stroke={muted} strokeWidth="2.2" />
              <path d="M112 318 H138 V328 H112 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            </g>
            <g transform={`rotate(${-armSwing} 120 112)`}>
              <rect x="114" y="112" width="12" height="84" rx="2" fill="none" stroke={muted} strokeWidth="2.2" />
            </g>
            <g transform={`rotate(${legSwing} 120 206)`}>
              <rect x="110" y="206" width="18" height="112" fill={fill} stroke={fg} strokeWidth="2.2" />
              <path d="M110 318 H142 V328 H110 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            </g>
            <path d="M100 102 H138 L136 206 H98 Z" transform="skewX(-3)" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polyline points="122,102 135,120 130,126" fill="none" stroke={fg} strokeWidth="1.8" />
            {accent && <circle cx="127" cy="126" r="2.8" fill={red} />}
            <g transform={`rotate(${armSwing} 120 112)`}>
              <rect x="113" y="112" width="14" height="86" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
              <rect x="115" y="198" width="10" height="11" rx="2" fill={fg} />
            </g>
            <rect x="115" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 122 90)`}>
              <rect x="106" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="124" y1="68" x2="135" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "thinking":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="122" y="206" width="17" height="114" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M122 320 H150 V329 H122 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            <rect x="96" y="206" width="19" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M96 320 H127 V329 H96 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M88 102 H148 L143 206 H92 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="116,102 128,148 139,102" fill={lapel} />
            {accent && <line x1="100" y1="144" x2="112" y2="144" stroke={red} strokeWidth="3.2" />}
            <rect x="84" y="148" width="60" height="12" rx="3" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M132 148 L138 112 L132 88" fill="none" stroke={fg} strokeWidth="12.5" />
            <path d="M132 148 L138 112 L132 88" fill="none" stroke={fill} strokeWidth="8.2" />
            <circle cx="132" cy="88" r="5" fill={fg} />
            <rect x="113" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${4 + headAngle} 119 70)`}>
              <rect x="103" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="118" y1="68" x2="132" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "observing":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="122" y="206" width="17" height="114" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M122 320 H150 V329 H122 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            <rect x="96" y="206" width="19" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M96 320 H127 V329 H96 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M88 102 H148 L143 206 H92 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="116,102 128,148 139,102" fill={lapel} />
            <rect x="82" y="138" width="66" height="14" rx="3" fill={fill} stroke={fg} strokeWidth="2.2" />
            <line x1="118" y1="138" x2="118" y2="152" stroke={fg} strokeWidth="1.6" />
            {accent && <line x1="100" y1="126" x2="110" y2="126" stroke={red} strokeWidth="2.8" />}
            <rect x="113" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 119 90)`}>
              <rect x="103" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="119" y1="68" x2="133" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "pointing":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="116" y="206" width="17" height="114" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M116 320 H144 V329 H116 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            <rect x="90" y="206" width="19" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M90 320 H121 V329 H90 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M82 102 H142 L137 206 H86 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="110,102 122,148 133,102" fill={lapel} />
            {accent && <line x1="94" y1="144" x2="106" y2="144" stroke={red} strokeWidth="3.2" />}
            <rect x="72" y="108" width="14" height="92" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="74" y="200" width="10" height="12" rx="2" fill={fg} />
            <rect x="130" y="108" width="66" height="12" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M196 110 H208 V118 H196 Z" fill={fg} />
            <rect x="107" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${headAngle} 113 90)`}>
              <rect x="97" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="113" y1="68" x2="127" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );

      case "working":
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <rect x="108" y="206" width="17" height="114" fill="none" stroke={muted} strokeWidth="2.2" />
            <path d="M108 320 H136 V329 H108 Z" fill="none" stroke={muted} strokeWidth="2.2" />
            <rect x="84" y="206" width="19" height="114" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M84 320 H115 V329 H84 Z" fill={fill} stroke={fg} strokeWidth="2.2" />
            <path d="M78 102 H138 L131 206 H80 Z" transform="skewX(2)" fill={fill} stroke={fg} strokeWidth="2.2" />
            <polygon points="106,102 118,146 129,102" fill={lapel} />
            {accent && <circle cx="122" cy="124" r="2.8" fill={red} />}
            <path d="M126 116 L142 152 L162 152" fill="none" stroke={fg} strokeWidth="12.5" />
            <path d="M126 116 L142 152 L162 152" fill="none" stroke={fill} strokeWidth="8.2" />
            <circle cx="164" cy="152" r="4.2" fill={fg} />
            <rect x="70" y="108" width="14" height="86" rx="2" fill={fill} stroke={fg} strokeWidth="2.2" />
            <rect x="102" y="89" width="10" height="14" fill={fill} stroke={fg} strokeWidth="2.2" />
            <g transform={`rotate(${6 + headAngle} 110 72)`}>
              <rect x="94" y="50" width="32" height="40" rx="8" fill={fill} stroke={fg} strokeWidth="2.2" />
              <line x1="110" y1="68" x2="124" y2="68" stroke={fg} strokeWidth="1.9" />
            </g>
          </g>
        );
    }
  };

  return (
    <svg
      id={id}
      viewBox="0 0 240 360"
      width={width}
      height={height}
      className={className}
      style={{
        overflow: "visible",
        transform: flipX ? "scaleX(-1)" : undefined,
        transformOrigin: "center bottom",
        ...style,
      }}
      aria-label={`Sarvopaya geometric business owner - ${pose} pose`}
    >
      {renderBody()}
    </svg>
  );
};
