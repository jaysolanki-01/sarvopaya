import React from "react";
import { COLORS, FONTS } from "../../config/theme";

export type NetworkNode = {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
};

export const CORE_NODES: NetworkNode[] = [
  { id: "strategy", label: "STRATEGY", sublabel: "Direction & Positioning", x: 1180, y: 540 },
  { id: "creative", label: "CREATIVE", sublabel: "Distinctive Identity", x: 2660, y: 540 },
  { id: "performance", label: "PERFORMANCE", sublabel: "Demand & Acquisition", x: 1180, y: 1480 },
  { id: "technology", label: "TECHNOLOGY", sublabel: "Systems & Experience", x: 2660, y: 1480 },
];

export const NEXUS_CENTER = { x: 1920, y: 1010 };

export const NetworkSystem: React.FC<{
  showLabels?: boolean;
  className?: string;
}> = ({ showLabels = true, className = "" }) => (
  <svg
    viewBox="0 0 3840 2160"
    width={3840}
    height={2160}
    className={className}
    style={{ position: "absolute", inset: 0, overflow: "visible" }}
  >
    {/* Subtle structural rings */}
    <circle
      className="net-ring"
      cx={NEXUS_CENTER.x}
      cy={NEXUS_CENTER.y}
      r={320}
      fill="none"
      stroke={COLORS.grey}
      strokeWidth={1.6}
      strokeOpacity={0.35}
      strokeDasharray="10 14"
    />
    <circle
      className="net-ring"
      cx={NEXUS_CENTER.x}
      cy={NEXUS_CENTER.y}
      r={580}
      fill="none"
      stroke={COLORS.white}
      strokeWidth={1.2}
      strokeOpacity={0.14}
    />

    {/* Perimeter diamond connections */}
    <path
      className="net-link-sub"
      d={`M ${CORE_NODES[0].x} ${CORE_NODES[0].y} L ${CORE_NODES[1].x} ${CORE_NODES[1].y} L ${CORE_NODES[3].x} ${CORE_NODES[3].y} L ${CORE_NODES[2].x} ${CORE_NODES[2].y} Z`}
      fill="none"
      stroke={COLORS.white}
      strokeWidth={2}
      strokeOpacity={0.28}
    />

    {/* Signature red spokes connecting all 4 disciplines to central Sarvopaya nexus */}
    {CORE_NODES.map((n) => (
      <path
        key={`spoke-${n.id}`}
        className="net-spoke"
        d={`M ${NEXUS_CENTER.x} ${NEXUS_CENTER.y} L ${n.x} ${n.y}`}
        fill="none"
        stroke={COLORS.red}
        strokeWidth={5}
        strokeLinecap="round"
      />
    ))}

    {/* Outer discipline nodes */}
    {CORE_NODES.map((n) => (
      <g key={n.id} className="net-node" transform={`translate(${n.x} ${n.y})`}>
        <rect
          x={-260}
          y={-88}
          width={520}
          height={176}
          fill={COLORS.black}
          stroke={COLORS.white}
          strokeWidth={2.5}
        />
        <rect x={-260} y={-88} width={10} height={176} fill={COLORS.red} />
        {showLabels && (
          <>
            <text
              x={-216}
              y={-4}
              fill={COLORS.white}
              fontFamily={FONTS.display}
              fontSize={46}
              fontWeight={700}
              letterSpacing="0.1em"
            >
              {n.label}
            </text>
            <text
              x={-216}
              y={46}
              fill={COLORS.grey}
              fontFamily={FONTS.body}
              fontSize={28}
              fontWeight={400}
              letterSpacing="0.06em"
            >
              {n.sublabel}
            </text>
          </>
        )}
      </g>
    ))}

    {/* Central Sarvopaya Approach Nexus */}
    <g className="net-nexus" transform={`translate(${NEXUS_CENTER.x} ${NEXUS_CENTER.y})`}>
      <circle r={116} fill={COLORS.black} stroke={COLORS.red} strokeWidth={6} />
      <circle r={88} fill="none" stroke={COLORS.white} strokeWidth={2} strokeOpacity={0.35} />
      <circle r={16} fill={COLORS.red} />
      <text
        y={170}
        textAnchor="middle"
        fill={COLORS.white}
        fontFamily={FONTS.body}
        fontSize={28}
        fontWeight={600}
        letterSpacing="0.28em"
      >
        SARVOPAYA SYSTEM
      </text>
    </g>
  </svg>
);
