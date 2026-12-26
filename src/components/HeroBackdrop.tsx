"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";
import LavaMonsterStage from "./LavaMonsterStage";
import LightningStage from "./LightningStage";

const EMBERS = [
  { left: "6%", delay: "0s", duration: "6.5s", size: 4 },
  { left: "15%", delay: "1.4s", duration: "7.8s", size: 3 },
  { left: "26%", delay: "0.8s", duration: "5.9s", size: 5 },
  { left: "38%", delay: "2.3s", duration: "7.2s", size: 3 },
  { left: "50%", delay: "0.3s", duration: "6.1s", size: 5 },
  { left: "63%", delay: "1.9s", duration: "7.5s", size: 4 },
  { left: "74%", delay: "2.8s", duration: "6.4s", size: 4 },
  { left: "86%", delay: "0.5s", duration: "8.1s", size: 3 },
  { left: "94%", delay: "1.1s", duration: "5.4s", size: 5 },
];

export default function HeroBackdrop() {
  const { theme, beastMode, beastBurstKey } = useTheme();

  return (
    <>
      {/* Theme 1: Monster & Lava Volcanic Base (flipped so dark side sits behind right-column text) */}
      <img
        src="/images/hero-monster-lava.jpg"
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover object-center -scale-x-100 transition-opacity duration-1000 ${
          theme === "lava" ? "opacity-65 scale-y-100" : "opacity-0 scale-y-105"
        }`}
      />

      {/* Live Mini-Monsters → Giant Titan THUD → Slate-Wipe Animation (Lava + Monster Theme) */}
      {theme === "lava" && <LavaMonsterStage />}

      {/* Theme 2: Deep Jungle Storm — Colossal Gorilla vs Godzilla (flipped so dark canopy sits behind right-column text & fight shines in center-left) */}
      <img
        src="/images/hero-gorilla-godzilla.jpg"
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover object-center -scale-x-100 transition-all duration-700 ${
          theme === "apex"
            ? beastMode
              ? "opacity-95"
              : "opacity-90"
            : "opacity-0"
        }`}
        style={
          theme === "apex" && beastMode
            ? { filter: "contrast(1.18) saturate(1.25) brightness(1.06)" }
            : undefined
        }
      />

      {/* Live Forked Lightning Bolts + Storm Rain Overlay (Gorilla vs Godzilla Theme) */}
      {theme === "apex" && <LightningStage beastMode={beastMode} />}

      {/* Atmospheric Jungle Storm Glow (Apex Theme) */}
      {theme === "apex" && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            beastMode ? "opacity-60" : "opacity-35"
          }`}
          style={{
            background: beastMode
              ? "linear-gradient(125deg, rgba(239,68,68,0.34) 0%, transparent 30%, rgba(250,204,21,0.28) 62%, rgba(56,189,248,0.18) 100%)"
              : "linear-gradient(125deg, rgba(16,185,129,0.2) 0%, transparent 32%, rgba(56,189,248,0.22) 68%, transparent 100%)",
          }}
        />
      )}

      {/* Adrenaline Edge Vignette Pulse when Beast Mode is ON */}
      {beastMode && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none beast-vignette-pulse"
          style={{
            boxShadow: "inset 0 0 120px rgba(239, 68, 68, 0.55), inset 0 0 60px rgba(250, 204, 21, 0.28)",
          }}
        />
      )}

      {/* Lightning Slash Flash Burst on Beast Mode Activation */}
      {beastMode && beastBurstKey > 0 && (
        <svg
          key={beastBurstKey}
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none animate-claw-slash z-[3]"
        >
          <defs>
            <linearGradient id="titan-bolt-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
              <stop offset="45%" stopColor="#facc15" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#e0f2fe" stopOpacity="1" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 140 660 L 420 420 L 380 390 L 760 190 L 730 160 L 1080 50" stroke="url(#titan-bolt-grad)" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 240 680 L 560 440 L 530 410 L 890 210 L 1130 95" stroke="url(#titan-bolt-grad)" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {/* Contrast Scrims: keep LEFT titans/animations vividly visible while framing RIGHT product tub cleanly */}
      <div
        className="absolute inset-0 transition-colors duration-700 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--bg-main) 52%, transparent) 0%, color-mix(in srgb, var(--bg-main) 28%, transparent) 44%, color-mix(in srgb, var(--bg-main) 78%, transparent) 78%, color-mix(in srgb, var(--bg-main) 92%, transparent) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--bg-main) 34%, transparent) 0%, transparent 40%, var(--bg-main) 100%)",
        }}
      />

      {/* Pulsing Dual-Tone Energy Orbs */}
      <div
        className={`absolute -top-28 right-1/4 w-[540px] h-[540px] rounded-full blur-[130px] pointer-events-none animate-pulse-slow ${
          beastMode ? "opacity-55" : "opacity-30"
        }`}
        style={{ backgroundColor: "var(--accent-primary)" }}
      />
      <div
        className={`absolute -bottom-32 left-1/3 w-[440px] h-[440px] rounded-full blur-[130px] pointer-events-none animate-pulse-slow ${
          beastMode ? "opacity-40" : "opacity-20"
        }`}
        style={{ backgroundColor: "var(--accent-secondary)" }}
      />

      {/* Subtle Rising Embers / Plasma Sparks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]" aria-hidden="true">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="theme-ember absolute bottom-0 rounded-full"
            style={{
              left: e.left,
              width: `${beastMode ? e.size + 2 : e.size}px`,
              height: `${beastMode ? e.size + 2 : e.size}px`,
              animationDelay: e.delay,
              animationDuration: beastMode
                ? `${Math.max(2.2, parseFloat(e.duration) * 0.48)}s`
                : e.duration,
              backgroundColor:
                theme === "apex"
                  ? beastMode
                    ? i % 2 === 0
                      ? "#facc15"
                      : "#ef4444"
                    : i % 2 === 0
                      ? "#38bdf8"
                      : "#10b981"
                  : i % 2 === 0
                    ? "var(--accent-primary)"
                    : "var(--accent-secondary)",
              boxShadow:
                theme === "apex"
                  ? beastMode
                    ? i % 2 === 0
                      ? "0 0 18px #facc15"
                      : "0 0 18px #ef4444"
                    : i % 2 === 0
                      ? "0 0 14px #38bdf8"
                      : "0 0 14px #10b981"
                  : i % 2 === 0
                    ? "0 0 12px var(--accent-primary)"
                    : "0 0 12px var(--accent-secondary)",
            }}
          />
        ))}
      </div>
    </>
  );
}
