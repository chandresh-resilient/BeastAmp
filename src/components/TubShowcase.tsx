"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Flame, Sparkles, Pause, Play } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export interface TubRendition {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  tag: string;
  theme: "lava" | "classic";
}

export const TUB_RENDITIONS: TubRendition[] = [
  {
    id: "monster-lava",
    src: "/images/tub-monster-lava.jpg",
    alt: "BEAST AMP Blueberry Blast tub on molten lava basalt with neon acid-green lightning arcs",
    title: "Monster × Lava",
    subtitle: "Molten magma & neon-lime surge",
    tag: "Edition 01",
    theme: "lava",
  },
  {
    id: "lava-eruption",
    src: "/images/tub-lava-eruption.jpg",
    alt: "BEAST AMP Blueberry Blast tub erupting through volcanic magma splash and shockwaves",
    title: "Magma Eruption",
    subtitle: "Volcanic splash & energy shockwave",
    tag: "Edition 02",
    theme: "lava",
  },
  {
    id: "official-tub",
    src: "/images/beastamp-tub.jpeg",
    alt: "Official BEAST AMP Pre-Workout Blueberry Blast 300g packaging tub",
    title: "Official Label",
    subtitle: "300 g • 30 Servings • Transparent",
    tag: "Edition 03",
    theme: "classic",
  },
];

const INTERVAL_MS = 3800;

export default function TubShowcase() {
  const { beastMode } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const effectiveInterval = beastMode ? 2200 : INTERVAL_MS;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TUB_RENDITIONS.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + TUB_RENDITIONS.length) % TUB_RENDITIONS.length
    );
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, effectiveInterval);
    return () => window.clearInterval(timer);
  }, [paused, next, effectiveInterval]);

  const current = TUB_RENDITIONS[activeIndex];
  const BadgeIcon = current.theme === "lava" ? Flame : Sparkles;

  return (
    <div
      className="relative flex flex-col items-center w-full max-w-[460px] xl:max-w-[490px] mx-auto lg:ml-auto lg:mr-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Dynamic Ambient Halo */}
      <div
        className="absolute -inset-8 rounded-full blur-3xl opacity-40 pointer-events-none transition-colors duration-700"
        style={{
          background:
            "radial-gradient(circle, var(--accent-primary) 0%, var(--accent-secondary) 48%, transparent 74%)",
        }}
      />

      {/* Main Crossfade Stage — blended seamlessly into the hero backdrop */}
      <div className="relative animate-float-tub w-full">
        <div
          className="relative aspect-square rounded-[2rem] overflow-hidden border amp-glow transition-all duration-500 backdrop-blur-sm"
          style={{
            borderColor: "color-mix(in srgb, var(--border-accent) 55%, transparent)",
            backgroundColor: "color-mix(in srgb, var(--bg-card) 45%, transparent)",
            boxShadow:
              "0 24px 60px rgba(0,0,0,0.65), 0 0 42px var(--accent-glow), inset 0 0 48px rgba(0,0,0,0.55)",
          }}
        >
          {TUB_RENDITIONS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive
                    ? "opacity-95 scale-100 z-10"
                    : "opacity-0 scale-105 z-0 pointer-events-none"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`w-full h-full object-cover ${
                    isActive && !paused ? "theme-ken-burns" : ""
                  }`}
                  style={{
                    filter:
                      item.theme === "lava"
                        ? "contrast(1.06) saturate(1.12) brightness(0.92)"
                        : "contrast(1.04) brightness(0.88) saturate(1.06)",
                    WebkitMaskImage:
                      "radial-gradient(circle at 50% 50%, black 58%, rgba(0,0,0,0.82) 78%, rgba(0,0,0,0.28) 100%)",
                    maskImage:
                      "radial-gradient(circle at 50% 50%, black 58%, rgba(0,0,0,0.82) 78%, rgba(0,0,0,0.28) 100%)",
                  }}
                />
                {/* Theme-matched atmospheric color glaze so the tub sits naturally inside the scene */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 52%, transparent 34%, color-mix(in srgb, var(--bg-main) 62%, transparent) 82%, color-mix(in srgb, var(--bg-main) 92%, transparent) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-25 mix-blend-screen"
                  style={{
                    background:
                      "linear-gradient(145deg, var(--accent-primary) 0%, transparent 45%, var(--accent-secondary) 100%)",
                  }}
                />
                {/* Subtle bottom gradient for badge legibility */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/88 via-black/40 to-transparent" />
              </div>
            );
          })}

          {/* Top Floating Edition Counter + Pause */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-extrabold uppercase tracking-wider backdrop-blur-md border text-white"
              style={{
                backgroundColor: "rgba(5, 8, 10, 0.72)",
                borderColor: "var(--border-accent)",
              }}
            >
              <BadgeIcon className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
              <span>
                {String(activeIndex + 1).padStart(2, "0")}/{String(TUB_RENDITIONS.length).padStart(2, "0")} • {current.title}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume rendition transition" : "Pause rendition transition"}
              className="w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Left / Right Manual Controls */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous box rendition"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next box rendition"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Caption Overlay */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-3">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/75">
                {current.tag} • 300 g / 30 Servings
              </div>
              <div className="font-display text-lg font-bold uppercase text-white tracking-wide leading-tight">
                {current.subtitle}
              </div>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 border border-white/15 text-[10px] font-mono font-bold text-white shrink-0">
              100% Open Label
            </span>
          </div>

          {/* Animated Progress Bar */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15 z-20 overflow-hidden">
            {!paused && (
              <div
                key={`${activeIndex}-${paused}-${effectiveInterval}`}
                className="h-full theme-progress"
                style={{
                  animationDuration: `${effectiveInterval}ms`,
                  background:
                    "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Interactive Thumbnail Strip (3 Clean Renditions) */}
      <div className="relative z-20 mt-4 grid grid-cols-3 gap-3 w-full max-w-[380px]">
        {TUB_RENDITIONS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${item.title} rendition`}
              className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                isActive
                  ? "scale-105 opacity-100 shadow-lg"
                  : "opacity-65 hover:opacity-100 border-white/15 hover:border-white/40"
              }`}
              style={
                isActive
                  ? {
                      borderColor: "var(--accent-secondary)",
                      boxShadow: "0 0 18px var(--accent-glow)",
                    }
                  : undefined
              }
            >
              <img
                src={item.src}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
