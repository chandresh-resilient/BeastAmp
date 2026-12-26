"use client";

import React from "react";
import { Flame, Power, Zap } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function BeastModeControls() {
  const { theme, beastMode, toggleBeastMode } = useTheme();

  if (theme !== "apex") return null;

  return (
    <div className="space-y-2.5 pt-1">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={toggleBeastMode}
          aria-pressed={beastMode}
          className={`group relative inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-mono text-xs sm:text-sm font-black uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer overflow-hidden border-2 active:scale-95 ${
            beastMode
              ? "bg-gradient-to-r from-[#ff2a00] via-[#ff7a00] to-[#facc15] text-[#090402] border-[#fde047] shadow-[0_0_32px_rgba(255,42,0,0.65)] scale-[1.03]"
              : "bg-black/65 text-[#7dd3fc] border-[#38bdf8]/70 hover:border-[#facc15] hover:text-white hover:bg-[#081722]/90 shadow-[0_0_20px_rgba(14,165,233,0.35)]"
          }`}
        >
          {/* Animated sheen sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {beastMode ? (
            <>
              <Flame className="w-4 h-4 animate-pulse shrink-0" />
              <span>Beast Mode: Unleashed</span>
              <span className="px-1.5 py-0.5 rounded bg-black/25 text-[10px] font-black tracking-widest">
                ON
              </span>
            </>
          ) : (
            <>
              <Power className="w-4 h-4 shrink-0 text-[#ef4444]" />
              <span>Turn On Beast Mode</span>
              <Zap className="w-3.5 h-3.5 shrink-0 text-[#10b981]" />
            </>
          )}
        </button>

        {beastMode && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ef4444]/20 border border-[#ef4444]/60 text-[11px] font-mono font-bold uppercase tracking-wider text-[#fecaca] animate-pulse">
            <Flame className="w-3.5 h-3.5 text-[#facc15]" />
            Primal Overdrive • Heavy Sets Only
          </span>
        )}
      </div>

      {/* Punchy Jungle Titan Hype Mantra Strip */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono uppercase tracking-[0.16em] text-sky-200/80">
        <span>{beastMode ? "No Mercy" : "Train Primal"}</span>
        <span className="text-emerald-400">•</span>
        <span>{beastMode ? "Zero Excuses" : "Stay Locked In"}</span>
        <span className="text-emerald-400">•</span>
        <span>{beastMode ? "Rule The Jungle" : "Turn On Beast Mode"}</span>
      </div>
    </div>
  );
}
