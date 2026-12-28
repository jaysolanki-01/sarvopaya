import React from "react";
import { COLORS, FONTS } from "../../config/theme";

export type CoverVariant =
  | "strategy"
  | "identity"
  | "campaign"
  | "performance"
  | "seo"
  | "website"
  | "experience";

export type PortfolioCoverSpec = {
  id: CoverVariant;
  num: string;
  category: string;
  title: string;
  subtitle: string;
};

export const PORTFOLIO_COVERS: PortfolioCoverSpec[] = [
  { id: "strategy", num: "01", category: "STRATEGY", title: "Brand Strategy\nPresentation", subtitle: "Positioning · Audience · Architecture" },
  { id: "identity", num: "02", category: "IDENTITY", title: "Brand Identity\nSystem", subtitle: "Grid · Typography · Visual Language" },
  { id: "campaign", num: "03", category: "CREATIVE", title: "Advertising\nCampaign Creative", subtitle: "Concept · Key Visual · Rollout" },
  { id: "performance", num: "04", category: "PERFORMANCE", title: "Performance\nMarketing Report", subtitle: "Attribution · Funnel · Optimisation" },
  { id: "seo", num: "05", category: "VISIBILITY", title: "SEO & Organic\nVisibility Report", subtitle: "Search Architecture · Content · Authority" },
  { id: "website", num: "06", category: "WEB", title: "Website Design\nPresentation", subtitle: "UX Structure · Editorial UI · Conversion" },
  { id: "experience", num: "07", category: "DIGITAL", title: "Digital Experience\nMockup", subtitle: "Responsive Flow · Interaction · Speed" },
];

/**
 * Pure illustrative monochrome editorial presentation cover.
 * Strictly zero fabricated client names, metrics, testimonials, or business claims.
 */
export const PortfolioCover: React.FC<{
  spec: PortfolioCoverSpec;
  className?: string;
  style?: React.CSSProperties;
}> = ({ spec, className = "", style }) => {
  const isLight = spec.id === "identity" || spec.id === "website";
  const bg = isLight ? COLORS.white : "#121212";
  const fg = isLight ? COLORS.black : COLORS.white;
  const muted = isLight ? "#555555" : COLORS.grey;
  const border = isLight ? "#DCDCDC" : "#2E2E2E";

  const renderArtwork = () => {
    switch (spec.id) {
      case "strategy":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            <rect x="0" y="0" width="380" height="220" fill="none" stroke={border} strokeWidth="1" />
            <circle cx="130" cy="110" r="68" fill="none" stroke={fg} strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx="210" cy="110" r="68" fill="none" stroke={fg} strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx="250" cy="110" r="68" fill="none" stroke={COLORS.red} strokeWidth="2" />
            <line x1="20" y1="110" x2="360" y2="110" stroke={muted} strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="190" cy="110" r="5" fill={COLORS.red} />
          </svg>
        );
      case "identity":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={`v${i}`} x1={40 + i * 75} y1="18" x2={40 + i * 75} y2="202" stroke={border} strokeWidth="1" />
            ))}
            {[0, 1, 2].map((i) => (
              <line key={`h${i}`} x1="20" y1={40 + i * 70} x2="360" y2={40 + i * 70} stroke={border} strokeWidth="1" />
            ))}
            <text x="42" y="138" fill={fg} fontFamily={FONTS.display} fontSize="112" fontWeight="700" letterSpacing="-4">Aa</text>
            <rect x="260" y="42" width="76" height="76" fill={fg} />
            <rect x="260" y="136" width="76" height="24" fill={COLORS.red} />
          </svg>
        );
      case "campaign":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            <rect x="18" y="18" width="210" height="184" fill="#1D1D1D" stroke={fg} strokeWidth="1.2" />
            <polygon points="50,180 120,62 195,180" fill="none" stroke={fg} strokeWidth="2" />
            <circle cx="122" cy="126" r="24" fill={COLORS.red} />
            <rect x="246" y="18" width="116" height="84" fill="#1B1B1B" stroke={muted} strokeWidth="1.2" />
            <rect x="246" y="118" width="116" height="84" fill="#1B1B1B" stroke={muted} strokeWidth="1.2" />
            <line x1="264" y1="60" x2="344" y2="60" stroke={fg} strokeWidth="2" />
            <line x1="264" y1="160" x2="328" y2="160" stroke={COLORS.red} strokeWidth="3" />
          </svg>
        );
      case "performance":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            {[40, 80, 120, 160, 200].map((y) => (
              <line key={y} x1="24" y1={y} x2="356" y2={y} stroke={border} strokeWidth="1" />
            ))}
            <polyline points="28,176 92,158 156,144 220,112 284,82 348,46" fill="none" stroke={COLORS.red} strokeWidth="3" />
            <polyline points="28,186 92,174 156,170 220,152 284,132 348,118" fill="none" stroke={fg} strokeWidth="1.6" strokeOpacity="0.65" />
            {[92, 156, 220, 284, 348].map((x, idx) => (
              <rect key={x} x={x - 10} y={180 - idx * 14} width="20" height={20 + idx * 14} fill="none" stroke={muted} strokeWidth="1" />
            ))}
          </svg>
        );
      case "seo":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            <rect x="24" y="24" width="332" height="38" rx="19" fill="none" stroke={fg} strokeWidth="1.6" />
            <circle cx="52" cy="43" r="8" fill="none" stroke={COLORS.red} strokeWidth="2" />
            <line x1="74" y1="43" x2="210" y2="43" stroke={muted} strokeWidth="2" />
            <rect x="24" y="84" width="180" height="12" fill={fg} fillOpacity="0.85" />
            <rect x="24" y="106" width="290" height="7" fill={muted} fillOpacity="0.45" />
            <rect x="24" y="136" width="150" height="12" fill={fg} fillOpacity="0.6" />
            <rect x="24" y="158" width="260" height="7" fill={muted} fillOpacity="0.35" />
            <rect x="24" y="186" width="110" height="10" fill={COLORS.red} />
          </svg>
        );
      case "website":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            <rect x="18" y="16" width="344" height="188" fill="none" stroke={fg} strokeWidth="1.8" />
            <line x1="18" y1="42" x2="362" y2="42" stroke={fg} strokeWidth="1.2" />
            <rect x="34" y="26" width="34" height="6" fill={fg} />
            <rect x="296" y="25" width="48" height="9" fill={COLORS.red} />
            <rect x="38" y="66" width="150" height="18" fill={fg} />
            <rect x="38" y="96" width="120" height="8" fill={muted} />
            <rect x="38" y="120" width="84" height="22" fill={fg} />
            <rect x="210" y="60" width="132" height="124" fill="#EFEFEF" stroke={border} strokeWidth="1" />
            <line x1="210" y1="60" x2="342" y2="184" stroke={border} strokeWidth="1" />
          </svg>
        );
      case "experience":
        return (
          <svg viewBox="0 0 380 220" width="100%" height="100%">
            <rect x="30" y="28" width="214" height="148" rx="6" fill="#1A1A1A" stroke={fg} strokeWidth="1.8" />
            <line x1="30" y1="54" x2="244" y2="54" stroke={border} strokeWidth="1.2" />
            <rect x="48" y="72" width="178" height="82" fill="none" stroke={muted} strokeWidth="1" />
            <rect x="266" y="42" width="86" height="156" rx="12" fill="#0E0E0E" stroke={fg} strokeWidth="1.8" />
            <rect x="282" y="66" width="54" height="32" fill={COLORS.red} />
            <rect x="282" y="112" width="54" height="6" fill={fg} />
            <rect x="282" y="128" width="38" height="6" fill={muted} />
            <circle cx="309" cy="176" r="6" fill="none" stroke={muted} strokeWidth="1.4" />
          </svg>
        );
    }
  };

  return (
    <div
      className={className}
      style={{
        width: 560,
        height: 700,
        background: bg,
        color: fg,
        border: `2px solid ${isLight ? "#C8C8C8" : "#343434"}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        boxShadow: "0 44px 100px rgba(0,0,0,0.55)",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Top index + category */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: muted,
          }}
        >
          {spec.category}
        </span>
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.red,
          }}
        >
          {spec.num}
        </span>
      </div>

      {/* Editorial mockup visual */}
      <div style={{ width: "100%", height: 280, marginTop: 12, marginBottom: 12 }}>
        {renderArtwork()}
      </div>

      {/* Title & illustrative label */}
      <div style={{ borderTop: `1px solid ${border}`, paddingTop: 22 }}>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: "-0.025em",
            whiteSpace: "pre-line",
          }}
        >
          {spec.title}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 18,
            color: muted,
            marginTop: 14,
            letterSpacing: "0.04em",
          }}
        >
          {spec.subtitle}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 13,
            color: muted,
            opacity: 0.65,
            marginTop: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Illustrative Editorial Mockup
        </div>
      </div>

      {/* Subtle corner red rule */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 72,
          height: 5,
          background: COLORS.red,
        }}
      />
    </div>
  );
};
