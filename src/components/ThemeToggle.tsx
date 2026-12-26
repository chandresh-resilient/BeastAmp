"use client";

import React from "react";
import { Flame, Zap } from "lucide-react";
import { useTheme, type ThemeId } from "./ThemeProvider";

interface ThemeToggleProps {
  fullWidth?: boolean;
}

const OPTIONS: { id: ThemeId; label: string; short: string; Icon: React.ElementType }[] = [
  { id: "lava", label: "Lava × Monster", short: "Lava", Icon: Flame },
  { id: "apex", label: "Gorilla × Godzilla", short: "Titans", Icon: Zap },
];

export default function ThemeToggle({ fullWidth = false }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Choose energy theme"
      className={`inline-flex items-center p-1 rounded-xl bg-black/55 border border-white/15 backdrop-blur-md gap-1 ${
        fullWidth ? "w-full" : ""
      }`}
    >
      {OPTIONS.map(({ id, label, short, Icon }) => {
        const active = theme === id;
        const activeClasses =
          id === "lava"
            ? "bg-gradient-to-r from-[#ff4d00] via-[#ff6a00] to-[#76ff03] text-[#050805] shadow-[0_0_18px_rgba(255,77,0,0.45)]"
            : "bg-gradient-to-r from-[#f59e0b] via-[#ff5500] to-[#10b981] text-[#050805] shadow-[0_0_18px_rgba(245,158,11,0.45)]";

        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            aria-pressed={active}
            title={`Switch to ${label} theme`}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg text-[11px] font-mono font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap ${
              fullWidth ? "flex-1 py-2.5 px-3" : "px-2.5 py-1.5"
            } ${
              active
                ? activeClasses
                : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className={fullWidth ? "inline" : "hidden xl:inline"}>{label}</span>
            {!fullWidth && <span className="xl:hidden">{short}</span>}
          </button>
        );
      })}
    </div>
  );
}
