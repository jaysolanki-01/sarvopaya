import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../../config/theme";
import { useSceneTimeline } from "../../lib/gsapTimeline";
import { CinemaStage } from "../../components/Transitions/CinemaStage";
import {
  GhostIndex,
  MonolithSlab,
  PerspectiveGridFloor,
} from "../../components/ArchitecturalForms/Monolith3D";
import { EditorialHeadline } from "../../components/Typography/EditorialText";

const TOWERS = [
  { left: 2120, height: 640, width: 250, depth: 80, top: 880, accent: false },
  { left: 2410, height: 920, width: 290, depth: 110, top: 600, accent: true },
  { left: 2740, height: 1140, width: 320, depth: 120, top: 380, accent: false },
  { left: 3100, height: 760, width: 260, depth: 90, top: 760, accent: false },
  { left: 3390, height: 520, width: 220, depth: 70, top: 1000, accent: false },
];

/**
 * SCENE 01 — THE VISION (V2 Cinema Edition · 0–8s · 240f)
 * Instant 0–2s hook: red laser crosshair locks → monumental VISION. slams →
 * 3D obsidian monolith skyline erupts from a sweeping perspective grid with
 * an ascending red trajectory slicing straight through the architecture.
 */
export const Scene01Vision: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic continuous camera glide: fast initial dive, authoritative pull-back
  const camScale = interpolate(frame, [0, 32, 130, 240], [1.26, 1.06, 1.0, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camX = interpolate(frame, [0, 240], [120, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gridPanY = interpolate(frame, [0, 240], [140, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scopeRef = useSceneTimeline((tl) => {
    // 0.0–1.0s INSTANT VISUAL HOOK: red crosshair laser lock + shutter flash
    tl.fromTo(".s1-laser-h", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "cinemaWhip" }, 0.0);
    tl.fromTo(".s1-laser-v", { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: "cinemaWhip" }, 0.05);
    tl.fromTo(".s1-reticle", { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "cinemaSnap" }, 0.1);
    tl.to(".s1-reticle, .s1-laser-v, .s1-laser-h", { opacity: 0, duration: 0.45, ease: "power2.out" }, 1.15);

    // Beat 1: Monumental flash word "VISION."
    tl.fromTo(
      ".s1-hook-word",
      { clipPath: "inset(0 100% 0 0)", x: -80, opacity: 1 },
      { clipPath: "inset(0 0% 0 0)", x: 0, duration: 0.55, ease: "cinemaSnap" },
      0.35
    );
    tl.to(".s1-hook-word", { opacity: 0, x: -120, duration: 0.45, ease: "cinemaWhip" }, 1.55);

    // Beat 2: Perspective floor + obsidian architectural monoliths erupt upward
    tl.fromTo(".s1-floor", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.9);
    tl.fromTo(
      ".s1-tower",
      { y: 900, opacity: 0, rotateY: -22 },
      { y: 0, opacity: 1, rotateY: -14, duration: 1.0, stagger: 0.1, ease: "sarvopaya" },
      1.35
    );

    // Ascending signature red growth vector cuts diagonally through the skyline
    tl.fromTo(".s1-vector", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.25, ease: "cinemaSnap" }, 2.6);
    tl.fromTo(".s1-vector-node", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.14 }, 3.1);

    // Beat 3: Left-aligned brutalist Swiss editorial lockup
    tl.fromTo(".s1-ghost", { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 1.0 }, 1.5);
    tl.fromTo(".s1-head-1", { y: 180, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "sarvopaya" }, 1.85);
    tl.fromTo(".s1-head-2", { y: 180, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, ease: "sarvopaya" }, 2.05);
    tl.fromTo(".s1-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.65, ease: "cinemaSnap" }, 2.55);
    tl.fromTo(".s1-sub", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 3.7);
    tl.fromTo(".s1-meta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55 }, 4.2);

    // Aggressive optical zoom exit into Scene 02
    tl.to(".s1-world", { scale: 1.18, x: -260, opacity: 0.2, duration: 0.75, ease: "cinemaWhip" }, 7.25);
  }, []);

  return (
    <CinemaStage sceneCode="01" sceneTitle="THE VISION" globalStartSec={0} fadeInFrames={4} fadeOutFrames={6}>
      <div
        ref={scopeRef}
        className="s1-world"
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale}) translateX(${camX}px)`,
          transformOrigin: "58% 52%",
        }}
      >
        {/* Monumental subtle ghost numeral */}
        <GhostIndex className="s1-ghost" size={1100} style={{ left: 100, top: 260 }}>
          01
        </GhostIndex>

        {/* Sweeping architectural perspective grid */}
        <PerspectiveGridFloor
          className="s1-floor"
          color="rgba(255,255,255,0.16)"
          style={{ transform: `translateY(${gridPanY}px)` }}
        />

        {/* Instant 0–2s laser crosshair hook */}
        <div
          className="s1-laser-h"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 1080,
            height: 3,
            background: COLORS.red,
            transformOrigin: "center center",
            zIndex: 25,
          }}
        />
        <div
          className="s1-laser-v"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 1920,
            width: 3,
            background: COLORS.red,
            transformOrigin: "center center",
            zIndex: 25,
          }}
        />
        <div
          className="s1-reticle"
          style={{
            position: "absolute",
            left: 1920 - 150,
            top: 1080 - 150,
            width: 300,
            height: 300,
            border: `2px solid ${COLORS.white}`,
            zIndex: 26,
          }}
        />

        {/* Monumental Beat-1 Flash Word */}
        <div
          className="s1-hook-word"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONTS.display,
            fontSize: 420,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            color: COLORS.white,
            zIndex: 28,
            pointerEvents: "none",
          }}
        >
          VISION<span style={{ color: COLORS.red }}>.</span>
        </div>

        {/* 3D obsidian monolith skyline */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            perspective: 2000,
            perspectiveOrigin: "72% 45%",
          }}
        >
          {TOWERS.map((tw, idx) => (
            <MonolithSlab
              key={idx}
              width={tw.width}
              height={tw.height}
              depth={tw.depth}
              accentEdge={tw.accent ? "top" : "none"}
              className="s1-tower"
              style={{
                position: "absolute",
                left: tw.left,
                top: tw.top,
              }}
            >
              {/* Crisp internal architectural floor mullions */}
              <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 38, height: "100%" }}>
                {Array.from({ length: Math.floor(tw.height / 92) }).map((_, r) => (
                  <div
                    key={r}
                    style={{
                      height: 1.5,
                      background:
                        r === 0 && tw.accent
                          ? COLORS.red
                          : "rgba(255,255,255,0.14)",
                    }}
                  />
                ))}
              </div>
              {tw.accent && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 30,
                    left: 28,
                    fontFamily: "monospace",
                    fontSize: 20,
                    letterSpacing: "0.2em",
                    color: COLORS.red,
                  }}
                >
                  SCALE // 01
                </div>
              )}
            </MonolithSlab>
          ))}
        </div>

        {/* Ascending diagonal red growth vector cutting through skyline */}
        <svg viewBox="0 0 3840 2160" width={3840} height={2160} style={{ position: "absolute", inset: 0, zIndex: 18 }}>
          <path
            className="s1-vector"
            d="M 1920 1540 L 2360 1240 L 2660 1160 L 3080 680 L 3660 320"
            fill="none"
            stroke={COLORS.red}
            strokeWidth={7}
            strokeLinecap="square"
          />
          {[
            [2360, 1240],
            [2660, 1160],
            [3080, 680],
            [3660, 320],
          ].map(([cx, cy], i) => (
            <circle key={i} className="s1-vector-node" cx={cx} cy={cy} r={i === 3 ? 18 : 11} fill={i === 3 ? COLORS.white : COLORS.red} stroke={COLORS.red} strokeWidth={i === 3 ? 6 : 0} />
          ))}
        </svg>

        {/* Brutalist left-aligned Swiss editorial lockup */}
        <div style={{ position: "absolute", left: 220, top: 580, maxWidth: 1700, zIndex: 20 }}>
          <EditorialHeadline size={214} tracking="-0.04em" className="s1-head-1">
            Building
          </EditorialHeadline>
          <EditorialHeadline size={214} tracking="-0.04em" className="s1-head-2">
            Takes <span style={{ color: COLORS.red }}>Vision.</span>
          </EditorialHeadline>

          <div
            className="s1-rule"
            style={{
              width: 360,
              height: 6,
              background: COLORS.red,
              marginTop: 52,
              transformOrigin: "left center",
            }}
          />

          <div
            className="s1-sub"
            style={{
              fontFamily: FONTS.body,
              fontSize: 48,
              fontWeight: 400,
              color: COLORS.softWhite,
              marginTop: 42,
              letterSpacing: "-0.01em",
            }}
          >
            Scaling it takes more than ambition.
          </div>

          <div
            className="s1-meta"
            style={{
              marginTop: 84,
              display: "flex",
              gap: 64,
              fontFamily: "monospace",
              fontSize: 22,
              letterSpacing: "0.2em",
              color: COLORS.grey,
            }}
          >
            <span>SARVOPAYA FILM</span>
            <span>//</span>
            <span>BEYOND MARKETING</span>
          </div>
        </div>
      </div>
    </CinemaStage>
  );
};
