"use client";

import { useState, useEffect, useRef } from "react";
import { LightCycles } from "@/app/components/LightCycles";
import { TextTracer } from "@/app/components/TextTracer";
import { HudMenu } from "@/app/components/HudMenu";
import { RorschachOverlay } from "@/app/components/RorschachOverlay";

type TrailPoint = { x: number; y: number; direction: "up" | "down" | "left" | "right" };
type TrailData = { red: TrailPoint[]; blue: TrailPoint[] };

export function Home() {
  const [redScore, setRedScore] = useState(0);
  const [blueScore, setBlueScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [rorschachMode, setRorschachMode] = useState(false);
  const trailDataRef = useRef<TrailData>({ red: [], blue: [] });

  // Toggle Rorschach mode with 'R' key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "r" || e.key === "R") {
        setRorschachMode((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);


  const handleScoreUpdate = (red: number, blue: number) => {
    setRedScore(red);
    setBlueScore(blue);
  };

  const handleTrailUpdate = (trails: TrailData) => {
    trailDataRef.current = trails;
  };

  const handleDartComplete = () => {
    setIntroComplete(true);
    setGameStarted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-hidden">
      {/* Light Cycles - always visible, paused during intro */}
      <LightCycles
        onScoreUpdate={handleScoreUpdate}
        onTrailUpdate={handleTrailUpdate}
        paused={!gameStarted}
      />

      {/* Rorschach ink blot overlay - toggle with 'R' key */}
      <RorschachOverlay active={rorschachMode} trailData={trailDataRef.current} />

      {/* Intro: Red & Blue build "appstorius" then dart down */}
      {!introComplete && (
        <TextTracer
          text="APPSTORIUS"
          onDartComplete={handleDartComplete}
        />
      )}

      {/* HUD Menu - only show after intro, hide in Rorschach mode */}
      {introComplete && !rorschachMode && <HudMenu />}

      {/* Mode toggle button - hidden for now, toggle with 'R' key still works */}
      {/* {introComplete && (
        <button
          onClick={() => setRorschachMode((prev) => !prev)}
          className="fixed bottom-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: rorschachMode
              ? "rgba(60, 50, 70, 0.8)"
              : "rgba(0, 200, 200, 0.15)",
            border: rorschachMode
              ? "1px solid rgba(80, 70, 90, 0.6)"
              : "1px solid rgba(0, 200, 200, 0.4)",
            boxShadow: rorschachMode
              ? "0 0 10px rgba(60, 50, 70, 0.3)"
              : "0 0 10px rgba(0, 200, 200, 0.2)",
          }}
          title={rorschachMode ? "Return to Light Cycles" : "Enter Rorschach Mode"}
        >
          {rorschachMode ? (
            // Grid/Tron icon for Light Cycles
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#00c8c8" strokeWidth="1.5">
              <rect x="2" y="2" width="5" height="5" />
              <rect x="11" y="2" width="5" height="5" />
              <rect x="2" y="11" width="5" height="5" />
              <rect x="11" y="11" width="5" height="5" />
            </svg>
          ) : (
            // Ink blot icon for Rorschach
            <svg width="20" height="20" viewBox="0 0 20 20" fill="rgba(80, 70, 100, 0.8)">
              <ellipse cx="10" cy="10" rx="4" ry="6" />
              <ellipse cx="6" cy="8" rx="2.5" ry="3" />
              <ellipse cx="14" cy="8" rx="2.5" ry="3" />
              <ellipse cx="5" cy="13" rx="2" ry="2.5" />
              <ellipse cx="15" cy="13" rx="2" ry="2.5" />
            </svg>
          )}
        </button>
      )} */}

      {/* Header with title and scores - hide in Rorschach mode */}
      <div
        className="fixed top-0 left-0 right-0 z-30 pointer-events-none transition-opacity duration-500"
        style={{ opacity: rorschachMode ? 0 : 1 }}
      >
        <div className="flex items-center justify-center gap-4 md:gap-8 py-4 md:py-6 px-4">
          {/* Red Score */}
          <div
            className="text-4xl md:text-6xl lg:text-7xl font-bold tabular-nums transition-all duration-700"
            style={{
              fontFamily: "Orbitron, sans-serif",
              color: "transparent",
              WebkitTextStroke: "2px #ff3366",
              filter: "drop-shadow(0 0 10px rgba(255, 51, 102, 0.5))",
              opacity: gameStarted ? 1 : 0.2
            }}
          >
            {redScore}
          </div>

          {/* Title + Tagline */}
          {introComplete && (
            <div className="flex flex-col items-center">
              <h1
                className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                <span style={{
                  color: "transparent",
                  WebkitTextStroke: "2px #ff3366",
                  textShadow: "0 0 20px rgba(255, 51, 102, 0.5)",
                  filter: "drop-shadow(0 0 10px rgba(255, 51, 102, 0.4))"
                }}>
                  APPST
                </span>
                <span style={{
                  color: "transparent",
                  WebkitTextStroke: "2px #3388ff",
                  textShadow: "0 0 20px rgba(51, 136, 255, 0.5)",
                  filter: "drop-shadow(0 0 10px rgba(51, 136, 255, 0.4))"
                }}>
                  ORIUS
                </span>
              </h1>
              <p
                className="text-xs md:text-sm tracking-widest uppercase mt-1"
                style={{
                  fontFamily: "Orbitron, sans-serif",
                  color: "#00ff88",
                  textShadow: "0 0 15px rgba(0, 255, 136, 0.6), 0 0 30px rgba(0, 255, 136, 0.3)",
                  animation: "fadeIn 1s ease-out 0.5s forwards",
                  opacity: 0,
                }}
              >
                Turning ideas into reality
              </p>
            </div>
          )}

          {/* Blue Score */}
          <div
            className="text-4xl md:text-6xl lg:text-7xl font-bold tabular-nums transition-all duration-700"
            style={{
              fontFamily: "Orbitron, sans-serif",
              color: "transparent",
              WebkitTextStroke: "2px #3388ff",
              filter: "drop-shadow(0 0 10px rgba(51, 136, 255, 0.5))",
              opacity: gameStarted ? 1 : 0.2
            }}
          >
            {blueScore}
          </div>
        </div>
      </div>
    </div>
  );
}
