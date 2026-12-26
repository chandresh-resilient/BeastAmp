"use client";

import React from "react";
import { Flame, Zap } from "lucide-react";
import { useTheme } from "./ThemeProvider";

/**
 * Unobstructed feature monster artwork panel anchored on the LEFT of Section 2,
 * ensuring the colossal Hell Monster (or Gorilla vs Godzilla) stays vividly visible
 * even after the hero banner glides into place.
 */
export default function ThemeMonsterPanel() {
  const { theme, beastMode } = useTheme();
  const isLava = theme === "lava";

  return (
    <div
      className="relative rounded-3xl overflow-hidden border-2 amp-glow transition-all duration-500 aspect-[16/10] w-full group"
      style={{
        borderColor: "var(--border-accent)",
        backgroundColor: "var(--bg-card)",
      }}
    >
      <img
        src={isLava ? "/images/hero-monster-lava.jpg" : "/images/hero-gorilla-godzilla.jpg"}
        alt={
          isLava
            ? "Colossal volcanic Hell Monster erupting from molten lava with neon acid-green lightning"
            : "Colossal silverback Gorilla clashing against Godzilla in a lightning storm jungle"
        }
        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        style={
          !isLava && beastMode
            ? { filter: "contrast(1.16) saturate(1.24) brightness(1.05)" }
            : { filter: "contrast(1.06) saturate(1.12)" }
        }
      />

      {/* Subtle bottom vignette for crisp badge readability */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

      {/* Top-left theme badge */}
      <div
        className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-extrabold uppercase tracking-wider backdrop-blur-md border text-white"
        style={{
          backgroundColor: "rgba(5, 8, 10, 0.72)",
          borderColor: "var(--border-accent)",
        }}
      >
        {isLava ? (
          <Flame className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
        ) : (
          <Zap className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
        )}
        <span>
          {isLava
            ? "Hell Monster • Lava Edition"
            : beastMode
              ? "Beast Mode Unleashed"
              : "Gorilla vs Godzilla"}
        </span>
      </div>

      {/* Bottom tagline strip */}
      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
        <span className="font-display text-sm sm:text-base font-bold uppercase tracking-wide text-white drop-shadow">
          {isLava ? "Molten Power. Zero Mercy." : "Titanic Strength. Zero Excuses."}
        </span>
      </div>
    </div>
  );
}
