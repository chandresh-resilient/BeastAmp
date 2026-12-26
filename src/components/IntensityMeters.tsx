"use client";

import React from "react";
import { Zap, Crosshair, Flame, Activity } from "lucide-react";
import { INTENSITY_METRICS } from "@/data/productData";

const ICON_MAP: Record<string, React.ElementType> = {
  energy: Zap,
  focus: Crosshair,
  pump: Activity,
  endurance: Flame,
};

export default function IntensityMeters() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {INTENSITY_METRICS.map((metric) => {
        const Icon = ICON_MAP[metric.id] || Zap;
        const pct = Math.min(100, Math.round((metric.score / 10) * 100));

        return (
          <div
            key={metric.id}
            className="group p-6 rounded-2xl bg-[#0b1220] border border-white/10 hover:border-sky-400/40 transition-all duration-300 flex flex-col justify-between gap-4 hover:-translate-y-1 shadow-lg shadow-black/30"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-sky-300">
                  {metric.tag}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide">
                  {metric.label}
                </h3>
                <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                  {metric.description}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">{metric.actives}</span>
                <span className="text-sky-300 font-bold">{metric.score.toFixed(1)}/10</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800/90 overflow-hidden p-[1px]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-cyan-300 transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
