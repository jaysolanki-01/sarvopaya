import React from "react";
import { COLORS, FONTS } from "../../config/theme";

type EditorialHeadlineProps = {
  children: React.ReactNode;
  size?: number;
  color?: string;
  tracking?: string;
  weight?: number;
  align?: "left" | "center" | "right";
  className?: string;
  style?: React.CSSProperties;
};

/** Masked editorial headline line designed for smooth clip/y GSAP reveals at 4K. */
export const EditorialHeadline: React.FC<EditorialHeadlineProps> = ({
  children,
  size = 112,
  color = COLORS.white,
  tracking = "-0.03em",
  weight = 700,
  align = "left",
  className = "",
  style,
}) => (
  <div style={{ overflow: "hidden", textAlign: align }}>
    <div
      className={className}
      style={{
        fontFamily: FONTS.display,
        fontSize: size,
        fontWeight: weight,
        letterSpacing: tracking,
        lineHeight: 1.02,
        color,
        textTransform: "uppercase",
        willChange: "transform, opacity",
        ...style,
      }}
    >
      {children}
    </div>
  </div>
);

export const SystemEyebrow: React.FC<{
  children: React.ReactNode;
  color?: string;
  accentDot?: boolean;
  className?: string;
}> = ({ children, color = COLORS.grey, accentDot = false, className = "" }) => (
  <div
    className={className}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 18,
      fontFamily: FONTS.body,
      fontSize: 30,
      fontWeight: 600,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color,
    }}
  >
    {accentDot && (
      <span
        style={{
          width: 14,
          height: 14,
          background: COLORS.red,
          display: "inline-block",
        }}
      />
    )}
    {children}
  </div>
);
