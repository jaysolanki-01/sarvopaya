import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { COLORS, FONTS, VIDEO } from "../config/theme";
import { getSceneAtFrame, SCENES, TOTAL_FRAMES } from "../config/scenes";
import { BrandFilm, SCENE_COMPONENTS } from "../composition/BrandFilm";
import { AUDIO_CONFIG } from "../config/audio";

function fmt(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export const App: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<"full" | number>("full");
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showVoGuide, setShowVoGuide] = useState(true);

  const activeDurationFrames = useMemo(
    () => (mode === "full" ? TOTAL_FRAMES : SCENES[mode].durationFrames),
    [mode]
  );

  const activeScene = useMemo(() => {
    if (mode !== "full") return SCENES[mode];
    return getSceneAtFrame(frame);
  }, [mode, frame]);

  const activeVoCue = useMemo(() => {
    const localSec =
      mode === "full"
        ? (frame - activeScene.startFrame) / VIDEO.fps
        : frame / VIDEO.fps;
    return activeScene.cues.find(
      (c) => localSec >= c.atSeconds && localSec <= c.endSeconds
    );
  }, [mode, frame, activeScene]);

  // Listen to Remotion Player events
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrame = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);

    player.addEventListener("frameupdate", onFrame);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onEnded);

    return () => {
      player.removeEventListener("frameupdate", onFrame);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onEnded);
    };
  }, [mode]);

  const togglePlay = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) p.pause();
    else p.play();
  }, [playing]);

  const restartScene = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    p.seekTo(mode === "full" ? activeScene.startFrame : 0);
  }, [mode, activeScene]);

  const jumpToScene = useCallback(
    (idx: number) => {
      if (mode === "full") {
        playerRef.current?.seekTo(SCENES[idx].startFrame);
      } else {
        setMode(idx);
        setFrame(0);
      }
    },
    [mode]
  );

  const toggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.();
    else document.exitFullscreen?.();
  }, []);

  // Spacebar play/pause shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" && (e.target as HTMLElement)?.tagName !== "INPUT") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlay]);

  const ActiveComponent = mode === "full" ? BrandFilm : SCENE_COMPONENTS[mode];
  const progressPct = (frame / Math.max(1, activeDurationFrames - 1)) * 100;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: COLORS.black,
        color: COLORS.white,
      }}
    >
      {/* Top Studio Bar */}
      <header
        style={{
          height: 56,
          padding: "0 24px",
          borderBottom: "1px solid #1F1F1F",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 9, height: 9, background: COLORS.red, display: "inline-block" }} />
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Sarvopaya Brand Film
          </span>
          <span style={{ fontSize: 12, color: COLORS.grey, letterSpacing: "0.06em" }}>
            3840 × 2160 · 30 FPS · 85s
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={() => {
              setMode("full");
              setFrame(0);
            }}
            style={{
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              background: mode === "full" ? COLORS.red : "transparent",
              color: COLORS.white,
              border: `1px solid ${mode === "full" ? COLORS.red : "#2C2C2C"}`,
            }}
          >
            Full Film (85s)
          </button>
          <button
            onClick={() => {
              const target = mode === "full" ? activeScene.index : mode;
              setMode(target);
              setFrame(0);
            }}
            style={{
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              background: mode !== "full" ? COLORS.red : "transparent",
              color: COLORS.white,
              border: `1px solid ${mode !== "full" ? COLORS.red : "#2C2C2C"}`,
            }}
          >
            Isolate Scene {activeScene.code}
          </button>
          <button
            onClick={() => setShowVoGuide((v) => !v)}
            style={{
              padding: "6px 12px",
              fontSize: 12,
              cursor: "pointer",
              background: "transparent",
              color: showVoGuide ? COLORS.white : COLORS.grey,
              border: `1px solid ${showVoGuide ? "#555" : "#2C2C2C"}`,
            }}
          >
            VO Guide: {showVoGuide ? "ON" : "OFF"}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 320px", minHeight: 0 }}>
        {/* Left: Player + Timeline */}
        <main style={{ display: "flex", flexDirection: "column", minWidth: 0, padding: 20, gap: 16 }}>
          {/* Viewport */}
          <div
            ref={stageRef}
            style={{
              flex: 1,
              minHeight: 320,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#050505",
              border: "1px solid #1F1F1F",
              padding: 12,
            }}
          >
            <div style={{ width: "100%", maxWidth: 1120, aspectRatio: "16 / 9" }}>
              <Player
                key={mode}
                ref={playerRef}
                component={ActiveComponent as React.ComponentType<Record<string, unknown>>}
                inputProps={mode === "full" ? { showVoGuide } : {}}
                durationInFrames={activeDurationFrames}
                fps={VIDEO.fps}
                compositionWidth={VIDEO.width}
                compositionHeight={VIDEO.height}
                style={{ width: "100%", height: "100%" }}
                controls={false}
                loop={mode !== "full"}
                acknowledgeRemotionLicense
              />
            </div>
          </div>

          {/* Transport Controls */}
          <div
            style={{
              padding: 16,
              background: "#101010",
              border: "1px solid #1F1F1F",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  onClick={togglePlay}
                  style={{
                    padding: "8px 18px",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    background: COLORS.red,
                    color: COLORS.white,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  onClick={restartScene}
                  style={{
                    padding: "8px 14px",
                    fontSize: 12,
                    background: "transparent",
                    color: COLORS.white,
                    border: "1px solid #2C2C2C",
                    cursor: "pointer",
                  }}
                >
                  Restart Scene
                </button>
                <button
                  onClick={toggleFullscreen}
                  style={{
                    padding: "8px 14px",
                    fontSize: 12,
                    background: "transparent",
                    color: COLORS.white,
                    border: "1px solid #2C2C2C",
                    cursor: "pointer",
                  }}
                >
                  Fullscreen
                </button>
              </div>

              <div className="tabular-nums" style={{ fontFamily: "monospace", fontSize: 13, color: COLORS.grey }}>
                <span style={{ color: COLORS.white, fontWeight: 700 }}>
                  {fmt(frame / VIDEO.fps)}
                </span>{" "}
                / {fmt(activeDurationFrames / VIDEO.fps)} · F{frame}/{activeDurationFrames}
              </div>
            </div>

            {/* Scrubber bar */}
            <input
              type="range"
              min={0}
              max={activeDurationFrames - 1}
              value={Math.min(frame, activeDurationFrames - 1)}
              onChange={(e) => playerRef.current?.seekTo(Number(e.target.value))}
              style={{ width: "100%", accentColor: COLORS.red, cursor: "pointer" }}
            />

            {/* Proportional 9-scene strip when in Full Film mode */}
            {mode === "full" && (
              <div style={{ display: "flex", width: "100%", height: 22, border: "1px solid #2C2C2C", overflow: "hidden" }}>
                {SCENES.map((s) => {
                  const isAct = s.id === activeScene.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => jumpToScene(s.index)}
                      title={`${s.code} · ${s.title} (${s.startSec}s–${s.endSec}s)`}
                      style={{
                        width: `${(s.durationSec / VIDEO.totalSeconds) * 100}%`,
                        border: "none",
                        borderRight: "1px solid #090909",
                        background: isAct ? COLORS.red : "#1C1C1C",
                        color: isAct ? COLORS.white : COLORS.grey,
                        fontSize: 10,
                        fontFamily: "monospace",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {s.code}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Live VO timing readout */}
            <div
              style={{
                padding: "10px 14px",
                borderLeft: `3px solid ${COLORS.red}`,
                background: "#090909",
                fontSize: 13,
                color: activeVoCue ? COLORS.white : COLORS.grey,
                minHeight: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <span>{activeVoCue ? `“${activeVoCue.text}”` : `Scene ${activeScene.code} — ${activeScene.title}`}</span>
              <span className="tabular-nums" style={{ fontSize: 11, fontFamily: "monospace", color: COLORS.grey, flexShrink: 0 }}>
                {Math.round(progressPct)}%
              </span>
            </div>
          </div>
        </main>

        {/* Right: Scene Selector & Render Status */}
        <aside
          style={{
            borderLeft: "1px solid #1F1F1F",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            overflowY: "auto",
          }}
        >
          <div style={{ padding: "14px 16px", borderBottom: "1px solid #1F1F1F", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.grey, textTransform: "uppercase" }}>
            Scenes (01 — 09)
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {SCENES.map((s) => {
              const isAct = s.id === activeScene.id;
              return (
                <button
                  key={s.id}
                  onClick={() => jumpToScene(s.index)}
                  style={{
                    textAlign: "left",
                    padding: "12px 16px",
                    border: "none",
                    borderBottom: "1px solid #181818",
                    borderLeft: isAct ? `3px solid ${COLORS.red}` : "3px solid transparent",
                    background: isAct ? "rgba(237,40,48,0.08)" : "transparent",
                    color: COLORS.white,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "monospace", color: isAct ? COLORS.red : COLORS.grey }}>
                    <span>SCENE {s.code}</span>
                    <span className="tabular-nums">
                      {fmt(s.startSec)}–{fmt(s.endSec)}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: COLORS.grey, marginTop: 2 }}>{s.characterPose}</div>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: "auto", padding: 16, borderTop: "1px solid #1F1F1F", background: "#0C0C0C", fontSize: 11, lineHeight: 1.5, color: COLORS.grey }}>
            <div style={{ fontWeight: 700, color: COLORS.white, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>
              Audio &amp; Render Status
            </div>
            <div>Voiceover file: <span style={{ color: AUDIO_CONFIG.voiceover.enabled ? "#22c55e" : "#f59e0b" }}>{AUDIO_CONFIG.voiceover.enabled ? "Active" : "Placeholder markers"}</span></div>
            <div>Music / SFX: <span style={{ color: AUDIO_CONFIG.music.enabled ? "#22c55e" : "#f59e0b" }}>{AUDIO_CONFIG.music.enabled ? "Active" : "Awaiting files"}</span></div>
            <div style={{ marginTop: 8, padding: 8, background: "#090909", border: "1px solid #1F1F1F", fontFamily: "monospace", fontSize: 10, color: COLORS.white }}>
              npm run render:preview<br />
              npm run render:4k
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
