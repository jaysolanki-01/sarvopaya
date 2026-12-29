import React from "react";
import { COLORS, FONTS } from "../../config/theme";

/**
 * Architectural 3D monolith slab used to replace childish doodle shapes
 * with mature, high-contrast spatial depth and crisp rim lighting.
 */
export const MonolithSlab: React.FC<{
  width: number;
  height: number;
  depth?: number;
  accentEdge?: "top" | "left" | "bottom" | "none";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  width,
  height,
  depth = 48,
  accentEdge = "none",
  className = "",
  style,
  children,
}) => (
  <div
    className={className}
    style={{
      position: "relative",
      width,
      height,
      transformStyle: "preserve-3d",
      ...style,
    }}
  >
    {/* Cast depth backing */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#050505",
        border: "1.5px solid rgba(255,255,255,0.08)",
        transform: `translateZ(${-depth}px)`,
      }}
    />
    {/* Front architectural obsidian face */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(155deg, #171717 0%, #0D0D0D 58%, #090909 100%)",
        border: "1.5px solid rgba(255,255,255,0.22)",
        borderTop:
          accentEdge === "top"
            ? `4px solid ${COLORS.red}`
            : "1.5px solid rgba(255,255,255,0.34)",
        borderLeft:
          accentEdge === "left"
            ? `4px solid ${COLORS.red}`
            : "1.5px solid rgba(255,255,255,0.26)",
        borderBottom:
          accentEdge === "bottom"
            ? `4px solid ${COLORS.red}`
            : "1.5px solid rgba(255,255,255,0.14)",
        boxShadow:
          "0 24px 44px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.12)",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * Full-width brutalist Swiss perspective floor plane for architectural scenes.
 */
export const PerspectiveGridFloor: React.FC<{
  color?: string;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({
  color = "rgba(255,255,255,0.14)",
  opacity = 1,
  className = "",
  style,
}) => (
  <div
    className={className}
    style={{
      position: "absolute",
      left: "-20%",
      right: "-20%",
      bottom: "-12%",
      height: "58%",
      perspective: 900,
      opacity,
      pointerEvents: "none",
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: "rotateX(74deg)",
        transformOrigin: "50% 0%",
        backgroundImage: `linear-gradient(to right, ${color} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${color} 1.5px, transparent 1.5px)`,
        backgroundSize: "160px 120px",
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(to bottom, rgba(9,9,9,0.92) 0%, rgba(9,9,9,0) 42%, rgba(9,9,9,0.75) 100%)",
      }}
    />
  </div>
);

/** Monumental architectural backdrop counter/ghost numeral */
export const GhostIndex: React.FC<{
  children: React.ReactNode;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}> = ({
  children,
  color = "rgba(255,255,255,0.035)",
  size = 920,
  style,
  className = "",
}) => (
  <div
    className={className}
    style={{
      position: "absolute",
      fontFamily: FONTS.display,
      fontSize: size,
      fontWeight: 700,
      lineHeight: 0.85,
      letterSpacing: "-0.06em",
      color,
      userSelect: "none",
      pointerEvents: "none",
      ...style,
    }}
  >
    {children}
  </div>
);
