"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

// ─── Types ────────────────────────────────────────────────────────────────────

type NodeData = {
  label: string;
  sub?: string;
  items?: string[];
  variant?: "channel" | "hub" | "stack" | "analytics" | "output";
};

type D2CNode = Node<NodeData>;

// ─── Custom Node ──────────────────────────────────────────────────────────────

function ArchNode({ data }: NodeProps<D2CNode>) {
  const isHub = data.variant === "hub";
  const isChannel = data.variant === "channel";
  const isOutput = data.variant === "output";

  const bg = isHub
    ? "rgba(237,40,48,0.07)"
    : isOutput
    ? "rgba(237,40,48,0.04)"
    : "rgba(255,255,255,0.025)";

  const border = isHub
    ? "1.5px solid rgba(237,40,48,0.5)"
    : isChannel
    ? "1px solid rgba(237,40,48,0.2)"
    : isOutput
    ? "1px solid rgba(237,40,48,0.25)"
    : "1px solid rgba(255,255,255,0.08)";

  const shadow = isHub
    ? "0 0 32px rgba(237,40,48,0.12), inset 0 1px 0 rgba(255,255,255,0.08)"
    : "inset 0 1px 0 rgba(255,255,255,0.05)";

  const labelColor = isHub ? "#ed2830" : "rgba(255,255,255,0.82)";

  return (
    <div
      style={{
        background: bg,
        border,
        borderRadius: 10,
        padding: isHub ? "14px 20px" : "10px 14px",
        minWidth: isHub ? 160 : 140,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: shadow,
        cursor: "default",
        userSelect: "none",
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ opacity: 0, pointerEvents: "none" }}
      />

      {data.sub && (
        <p
          style={{
            color: "rgba(237,40,48,0.65)",
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            fontFamily: "'Space Grotesk',sans-serif",
            marginBottom: 3,
          }}
        >
          {data.sub}
        </p>
      )}

      <p
        style={{
          color: labelColor,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          fontFamily: "'Space Grotesk',sans-serif",
          lineHeight: 1.25,
        }}
      >
        {data.label}
      </p>

      {data.items && data.items.length > 0 && (
        <ul
          style={{
            marginTop: 7,
            display: "flex",
            flexDirection: "column",
            gap: 3,
            listStyle: "none",
            padding: 0,
          }}
        >
          {data.items.map((it) => (
            <li
              key={it}
              style={{
                color: "rgba(255,255,255,0.28)",
                fontSize: 10,
                fontFamily: "'Inter',sans-serif",
                lineHeight: 1.35,
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <span
                style={{
                  width: 3,
                  height: 3,
                  borderRadius: "50%",
                  background: "rgba(237,40,48,0.4)",
                  flexShrink: 0,
                  display: "inline-block",
                }}
              />
              {it}
            </li>
          ))}
        </ul>
      )}

      <Handle
        type="source"
        position={Position.Right}
        style={{ opacity: 0, pointerEvents: "none" }}
      />
    </div>
  );
}

// ─── Node / Edge Data ─────────────────────────────────────────────────────────

const NODES: D2CNode[] = [
  // ── Traffic Channels (column 1) ──────────────────────────────────────────
  {
    id: "google-ads",
    type: "arch",
    position: { x: 0, y: 40 },
    data: {
      sub: "Channel",
      label: "Google Ads",
      variant: "channel",
      items: ["Search", "Shopping", "Performance Max"],
    },
  },
  {
    id: "meta-ads",
    type: "arch",
    position: { x: 0, y: 185 },
    data: {
      sub: "Channel",
      label: "Meta Ads",
      variant: "channel",
      items: ["Feed", "Reels", "Stories"],
    },
  },
  {
    id: "youtube",
    type: "arch",
    position: { x: 0, y: 330 },
    data: {
      sub: "Channel",
      label: "YouTube Ads",
      variant: "channel",
      items: ["In-Stream", "Bumper", "Discovery"],
    },
  },
  {
    id: "seo",
    type: "arch",
    position: { x: 0, y: 475 },
    data: {
      sub: "Channel",
      label: "SEO & Organic",
      variant: "channel",
      items: ["Google Search", "GEO / AI Search"],
    },
  },

  // ── D2C Store Hub (column 2) ─────────────────────────────────────────────
  {
    id: "store",
    type: "arch",
    position: { x: 285, y: 220 },
    data: {
      sub: "Hub",
      label: "D2C Store",
      variant: "hub",
      items: ["Shopify / WooCommerce", "Landing Pages", "Product Catalog"],
    },
  },

  // ── Data Stack (column 3) ────────────────────────────────────────────────
  {
    id: "tracking",
    type: "arch",
    position: { x: 560, y: 70 },
    data: {
      sub: "Tracking",
      label: "Event Pipeline",
      variant: "stack",
      items: ["GTM + Server GTM", "Meta Pixel + CAPI", "GA4 Ecommerce"],
    },
  },
  {
    id: "crm",
    type: "arch",
    position: { x: 560, y: 345 },
    data: {
      sub: "Retention",
      label: "CRM & Flows",
      variant: "stack",
      items: ["Klaviyo Email", "WhatsApp Flows", "Loyalty Programs"],
    },
  },

  // ── Analytics (column 4) ─────────────────────────────────────────────────
  {
    id: "analytics",
    type: "arch",
    position: { x: 835, y: 205 },
    data: {
      sub: "Intelligence",
      label: "Analytics Hub",
      variant: "analytics",
      items: ["GA4 + BigQuery", "Looker Studio", "Custom Dashboards"],
    },
  },

  // ── Optimization (column 5) ──────────────────────────────────────────────
  {
    id: "attribution",
    type: "arch",
    position: { x: 1110, y: 70 },
    data: {
      sub: "Attribution",
      label: "Attribution Engine",
      variant: "output",
      items: ["Data-Driven", "Cross-Channel", "View-Through"],
    },
  },
  {
    id: "optimizer",
    type: "arch",
    position: { x: 1110, y: 345 },
    data: {
      sub: "Optimization",
      label: "Budget Optimizer",
      variant: "output",
      items: ["ROAS × CAC × LTV", "Budget Reallocation", "Scaling Rules"],
    },
  },
];

const edgeDefaults = {
  type: "smoothstep" as const,
  markerEnd: { type: MarkerType.ArrowClosed, width: 14, height: 14 },
};

const EDGES: Edge[] = [
  // ── Traffic → Store (red, animated) ────────────────────────────────────
  {
    ...edgeDefaults,
    id: "e-g-s",
    source: "google-ads",
    target: "store",
    animated: true,
    style: { stroke: "#ed2830", strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#ed2830", width: 14, height: 14 },
  },
  {
    ...edgeDefaults,
    id: "e-m-s",
    source: "meta-ads",
    target: "store",
    animated: true,
    style: { stroke: "#ed2830", strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#ed2830", width: 14, height: 14 },
  },
  {
    ...edgeDefaults,
    id: "e-y-s",
    source: "youtube",
    target: "store",
    animated: true,
    style: { stroke: "#ed2830", strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#ed2830", width: 14, height: 14 },
  },
  {
    ...edgeDefaults,
    id: "e-seo-s",
    source: "seo",
    target: "store",
    animated: false,
    style: { stroke: "rgba(237,40,48,0.3)", strokeWidth: 1 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(237,40,48,0.3)", width: 12, height: 12 },
  },

  // ── Store → Data Stack ────────────────────────────────────────────────
  {
    ...edgeDefaults,
    id: "e-s-t",
    source: "store",
    target: "tracking",
    animated: true,
    style: { stroke: "rgba(255,255,255,0.3)", strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.3)", width: 14, height: 14 },
  },
  {
    ...edgeDefaults,
    id: "e-s-c",
    source: "store",
    target: "crm",
    animated: false,
    style: { stroke: "rgba(255,255,255,0.18)", strokeWidth: 1 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.18)", width: 12, height: 12 },
  },

  // ── Data Stack → Analytics ────────────────────────────────────────────
  {
    ...edgeDefaults,
    id: "e-t-a",
    source: "tracking",
    target: "analytics",
    animated: true,
    style: { stroke: "rgba(255,255,255,0.3)", strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.3)", width: 14, height: 14 },
  },
  {
    ...edgeDefaults,
    id: "e-c-a",
    source: "crm",
    target: "analytics",
    animated: false,
    style: { stroke: "rgba(255,255,255,0.18)", strokeWidth: 1 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.18)", width: 12, height: 12 },
  },

  // ── Analytics → Optimization ──────────────────────────────────────────
  {
    ...edgeDefaults,
    id: "e-a-at",
    source: "analytics",
    target: "attribution",
    animated: true,
    style: { stroke: "rgba(255,255,255,0.3)", strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.3)", width: 14, height: 14 },
  },
  {
    ...edgeDefaults,
    id: "e-a-opt",
    source: "analytics",
    target: "optimizer",
    animated: false,
    style: { stroke: "rgba(255,255,255,0.18)", strokeWidth: 1 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.18)", width: 12, height: 12 },
  },
  {
    ...edgeDefaults,
    id: "e-at-opt",
    source: "attribution",
    target: "optimizer",
    animated: false,
    style: { stroke: "rgba(255,255,255,0.1)", strokeWidth: 1, strokeDasharray: "4 3" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "rgba(255,255,255,0.1)", width: 11, height: 11 },
  },
];

const NODE_TYPES = { arch: ArchNode };

// ─── Main Component ───────────────────────────────────────────────────────────

export function D2CArchitectureFlow() {
  const onInit = useCallback(() => {}, []);

  return (
    <div
      className="relative w-full"
      style={{ height: 580 }}
    >
      {/* Override React Flow's default white background */}
      <style>{`
        .d2c-flow .react-flow__renderer,
        .d2c-flow .react-flow__container {
          background: transparent;
        }
        .d2c-flow .react-flow__attribution {
          background: transparent;
          color: rgba(255,255,255,0.15);
        }
        .d2c-flow .react-flow__attribution a {
          color: rgba(255,255,255,0.15);
        }
        .d2c-flow .react-flow__controls {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          box-shadow: none;
        }
        .d2c-flow .react-flow__controls-button {
          background: transparent;
          border-color: rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.4);
          fill: rgba(255,255,255,0.4);
        }
        .d2c-flow .react-flow__controls-button:hover {
          background: rgba(255,255,255,0.06);
        }
        .d2c-flow .react-flow__edge-path {
          stroke-linecap: round;
        }
        .d2c-flow .react-flow__handle {
          opacity: 0 !important;
          pointer-events: none;
        }
        .d2c-flow .react-flow__node:hover {
          z-index: 10;
        }
        .d2c-flow .react-flow__node.selected .arch-node {
          outline: none !important;
        }
        .d2c-flow .react-flow__pane {
          cursor: grab;
        }
        .d2c-flow .react-flow__pane:active {
          cursor: grabbing;
        }
      `}</style>

      <ReactFlow
        className="d2c-flow"
        nodes={NODES}
        edges={EDGES}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.08 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnScroll={false}
        zoomOnScroll={false}
        preventScrolling={false}
        minZoom={0.25}
        maxZoom={2}
        onInit={onInit}
        style={{ background: "transparent" }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          color="rgba(255,255,255,0.04)"
          gap={28}
          size={1.2}
        />
        <Controls
          position="bottom-left"
          showInteractive={false}
        />
      </ReactFlow>
    </div>
  );
}
