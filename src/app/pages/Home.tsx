"use client";

import { useState } from "react";
import { LightCycles } from "@/app/components/LightCycles";
import { TextTracer } from "@/app/components/TextTracer";
import { HudMenu } from "@/app/components/HudMenu";

export function Home() {
  const [redScore, setRedScore] = useState(0);
  const [blueScore, setBlueScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);


  const handleScoreUpdate = (red: number, blue: number) => {
    setRedScore(red);
    setBlueScore(blue);
  };

  const handleDartComplete = () => {
    setIntroComplete(true);
    setGameStarted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-hidden">
      {/* Light Cycles - always visible, paused during intro */}
      <LightCycles onScoreUpdate={handleScoreUpdate} paused={!gameStarted} />

      {/* Intro: Red & Blue build "appstorius" then dart down */}
      {!introComplete && (
        <TextTracer
          text="APPSTORIUS"
          onDartComplete={handleDartComplete}
        />
      )}

      {/* HUD Menu - only show after intro */}
      {introComplete && <HudMenu />}

      {/* Header with title and scores */}
      <div className="fixed top-0 left-0 right-0 z-30 pointer-events-none">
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
