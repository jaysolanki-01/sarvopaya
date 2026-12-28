import React from "react";
import { COLORS } from "../../config/theme";

type IconProps = {
  size?: number;
  color?: string;
  accent?: string;
  className?: string;
};

export const IconSocial: React.FC<IconProps> = ({ size = 64, color = COLORS.white, className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
    <rect x="8" y="10" width="48" height="36" rx="4" stroke={color} strokeWidth="2.4" />
    <path d="M18 24H38M18 32H30" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="46" cy="28" r="4" stroke={color} strokeWidth="2.2" />
    <path d="M22 46L18 54H46L42 46" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
);

export const IconAds: React.FC<IconProps> = ({ size = 64, color = COLORS.white, accent = COLORS.red, className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
    <circle cx="32" cy="32" r="22" stroke={color} strokeWidth="2.2" />
    <circle cx="32" cy="32" r="12" stroke={color} strokeWidth="2" />
    <circle cx="32" cy="32" r="3.5" fill={accent} />
    <path d="M32 4V12M32 52V60M4 32H12M52 32H60" stroke={color} strokeWidth="2" />
  </svg>
);

export const IconWeb: React.FC<IconProps> = ({ size = 64, color = COLORS.white, className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
    <rect x="6" y="10" width="52" height="44" rx="4" stroke={color} strokeWidth="2.4" />
    <line x1="6" y1="22" x2="58" y2="22" stroke={color} strokeWidth="2" />
    <circle cx="14" cy="16" r="2" fill={color} />
    <circle cx="22" cy="16" r="2" fill={color} />
    <rect x="14" y="30" width="18" height="16" stroke={color} strokeWidth="2" />
    <path d="M38 32H50M38 40H48" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IconAnalytics: React.FC<IconProps> = ({ size = 64, color = COLORS.white, className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M8 52H56M12 52V10" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    <rect x="18" y="34" width="7" height="18" stroke={color} strokeWidth="2" />
    <rect x="30" y="24" width="7" height="28" stroke={color} strokeWidth="2" />
    <rect x="42" y="14" width="7" height="38" stroke={color} strokeWidth="2" />
  </svg>
);

export const IconTech: React.FC<IconProps> = ({ size = 64, color = COLORS.white, className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className}>
    <rect x="20" y="20" width="24" height="24" rx="2" stroke={color} strokeWidth="2.4" />
    <rect x="26" y="26" width="12" height="12" stroke={color} strokeWidth="1.8" />
    <path d="M26 10V20M38 10V20M26 44V54M38 44V54M10 26H20M10 38H20M44 26H54M44 38H54" stroke={color} strokeWidth="2.2" />
  </svg>
);

export const CustomerGlyph: React.FC<{ size?: number; color?: string; className?: string }> = ({
  size = 56,
  color = COLORS.white,
  className,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
    <circle cx="24" cy="14" r="7" stroke={color} strokeWidth="2.2" />
    <path d="M10 40C10 31.5 16.2 26 24 26C31.8 26 38 31.5 38 40" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);
