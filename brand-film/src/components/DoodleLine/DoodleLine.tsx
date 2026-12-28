import React from "react";
import { COLORS } from "../../config/theme";

type DoodleLineProps = {
  d: string;
  color?: string;
  strokeWidth?: number;
  className?: string;
  opacity?: number;
  dashed?: string;
};

/**
 * Crisp geometric / hand-drawn-style SVG stroke primitive controlled via GSAP DrawSVGPlugin.
 */
export const DoodleLine: React.FC<DoodleLineProps> = ({
  d,
  color = COLORS.white,
  strokeWidth = 3,
  className = "draw-line",
  opacity = 1,
  dashed,
}) => (
  <path
    d={d}
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeDasharray={dashed}
    opacity={opacity}
    className={className}
  />
);
