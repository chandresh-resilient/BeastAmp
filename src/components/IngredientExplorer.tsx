"use client";

import React, { useState } from "react";
import {
  INGREDIENTS,
  NUTRITION_FACTS,
  BRAND,
  type IngredientDetail,
} from "@/data/productData";
import {
  Clock,
  CheckCircle2,
  Eye,
  X,
  FlaskConical,
  Sparkles,
  FileSpreadsheet,
} from "lucide-react";

const CATEGORIES: Array<"All" | IngredientDetail["category"]> = [
  "All",
  "Strength & Endurance",
  "Pump & Blood Flow",
  "Energy & Focus",
  "Electrolytes",
  "Absorption",
];

export default function IngredientExplorer() {
  const [activeCategory, setActiveCategory] = useState<"All" | IngredientDetail["category"]>("All");
  const [selectedId, setSelectedId] = useState<string>(INGREDIENTS[0].id);
  const [viewMode, setViewMode] = useState<"interactive" | "table">("interactive");
  const [labelModalOpen, setLabelModalOpen] = useState(false);

  const filtered =
    activeCategory === "All"
      ? INGREDIENTS
      : INGREDIENTS.filter((i) => i.category === activeCategory);

  const selected =
    INGREDIENTS.find((i) => i.id === selectedId) || INGREDIENTS[0];

  return (
    <div className="space-y-8">
      {/* Top Toggle Bar: Interactive Explorer vs Clinical Nutrition Table vs Flat Label */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/80 border border-slate-300/70 self-start">
          <button
            type="button"
            onClick={() => setViewMode("interactive")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              viewMode === "interactive"
                ? "bg-[#050810] text-white shadow-md"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            <FlaskConical className="w-4 h-4 text-sky-400" />
            <span>Interactive Breakdown</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              viewMode === "table"
                ? "bg-[#050810] text-white shadow-md"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-sky-400" />
            <span>Nutrition Facts Panel</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setLabelModalOpen(true)}
          className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl bg-white hover:bg-blue-50 text-slate-900 border border-slate-300 hover:border-blue-500 text-sm font-bold transition-colors shadow-sm cursor-pointer"
        >
          <Eye className="w-4 h-4 text-blue-600" />
          <span>Inspect Full Tub Label</span>
        </button>
      </div>

      {viewMode === "interactive" ? (
        <div className="space-y-6">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  const nextList =
                    cat === "All"
                      ? INGREDIENTS
                      : INGREDIENTS.filter((i) => i.category === cat);
                  if (nextList.length > 0 && !nextList.some((x) => x.id === selectedId)) {
                    setSelectedId(nextList[0].id);
                  }
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                    : "bg-white text-slate-700 border border-slate-300 hover:border-blue-400 hover:text-blue-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Cols: Clickable Active Ingredient Tiles */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filtered.map((item) => {
                const isSelected = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#070f20] text-white border-sky-400 shadow-xl shadow-blue-950/25 scale-[1.01]"
                        : "bg-white text-slate-900 border-slate-200 hover:border-blue-400 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isSelected ? "text-sky-400" : "text-blue-600"
                          }`}
                        >
                          {item.category}
                        </span>
                        <h4 className="text-lg font-black mt-0.5 leading-snug">
                          {item.name}
                        </h4>
                      </div>
                      <span
                        className={`font-mono text-base font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                          isSelected
                            ? "bg-sky-500/20 text-sky-300 border border-sky-400/30"
                            : "bg-slate-100 text-slate-900 border border-slate-200"
                        }`}
                      >
                        {item.amount}
                      </span>
                    </div>

                    <p
                      className={`text-xs sm:text-sm mt-2 ${
                        isSelected ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {item.role}
                    </p>

                    <div
                      className={`mt-4 w-full h-1.5 rounded-full overflow-hidden ${
                        isSelected ? "bg-white/15" : "bg-slate-200"
                      }`}
                    >
                      <div
                        className={`h-full rounded-full ${
                          isSelected
                            ? "bg-gradient-to-r from-blue-500 to-sky-300"
                            : "bg-blue-600"
                        }`}
                        style={{ width: `${item.meter}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 5 Cols: Deep-Dive Clinical Spec Drawer */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl bg-[#070f20] text-white p-7 sm:p-8 border border-sky-400/30 shadow-2xl space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    {selected.category}
                  </span>
                  <h3 className="font-display text-3xl font-bold uppercase text-white mt-1.5">
                    {selected.name}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">{selected.role}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-3xl font-bold text-sky-300">
                    {selected.amount}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">
                    Per 10 g Scoop
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block">Per 100 g</span>
                  <span className="text-white font-bold text-base mt-0.5 block">
                    {selected.per100g}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    Onset Window
                  </span>
                  <span className="text-sky-300 font-bold text-base mt-0.5 block">
                    {selected.kickInTime}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Performance Function
                  </h5>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {selected.benefit}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/25">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-sky-300 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Why It&apos;s Dosed Here
                  </h5>
                  <p className="text-sm text-sky-100/90 leading-relaxed">
                    {selected.scienceNote}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>100% Open Label</span>
                <span className="text-emerald-400 font-semibold">No Proprietary Blend</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* CLINICAL SUPPLEMENT FACTS TABLE */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-slate-900 shadow-xl overflow-hidden">
            <div className="bg-[#050810] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-4 border-blue-600">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-sky-400">
                  Radical Label Transparency
                </span>
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide mt-0.5">
                  Nutrition Facts
                </h3>
              </div>
              <div className="font-mono text-xs sm:text-sm text-slate-300 sm:text-right">
                <div>Serving Size: <strong className="text-white">{BRAND.servingSize}</strong></div>
                <div>Servings Per Container: <strong className="text-white">{BRAND.servingsPerContainer}</strong></div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b-2 border-slate-900 text-xs font-mono uppercase text-slate-700">
                    <th className="py-3.5 px-6 font-bold">Nutrients</th>
                    <th className="py-3.5 px-4 font-bold text-right">Per Serving (10 g)</th>
                    <th className="py-3.5 px-4 font-bold text-right">Per 100 g</th>
                    <th className="py-3.5 px-6 font-bold text-right">%RDA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm sm:text-[15px]">
                  {NUTRITION_FACTS.map((row) => (
                    <tr
                      key={row.nutrient}
                      className={
                        row.highlight
                          ? "bg-blue-50/70 font-semibold text-slate-950"
                          : "hover:bg-slate-50 text-slate-800"
                      }
                    >
                      <td className="py-3 px-6 flex items-center gap-2">
                        {row.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                        )}
                        <span>{row.nutrient}</span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">
                        {row.perServing}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-600">
                        {row.per100g}
                      </td>
                      <td className="py-3 px-6 text-right font-mono text-slate-600">
                        {row.rda}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
              **%RDA not established for sports-performance amino acids and stimulants. *Minor unit-typo proofing notes on pre-launch artwork (Saturated Fat &amp; Piperine per-100g units) should be finalized before commercial print. Data aligned with the flat packaging artwork.
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-3xl bg-[#070f20] text-white border border-sky-400/20 space-y-4">
              <h4 className="font-display text-xl font-bold uppercase text-sky-400">
                Recommended Use
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                {BRAND.recommendedUse}
              </p>
              <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-slate-300 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Net Weight</span>
                  <span className="text-white font-bold">{BRAND.netWeight}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Flavor</span>
                  <span className="text-sky-300 font-bold">{BRAND.flavor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Added Sugar</span>
                  <span className="text-emerald-400 font-bold">0 mg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Manufacturer</span>
                  <span className="text-white font-bold">{BRAND.manufacturer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">FSSAI Lic.</span>
                  <span className="text-white font-bold">{BRAND.fssai}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 text-amber-950 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Safety &amp; Storage
              </h4>
              <p className="text-xs leading-relaxed">{BRAND.warning}</p>
              <p className="text-xs leading-relaxed pt-1 border-t border-amber-200/80">
                <strong>Storage:</strong> {BRAND.storage}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Full Flat Label Lightbox Modal */}
      {labelModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLabelModalOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full bg-[#0b1220] rounded-3xl border border-sky-400/30 p-4 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white uppercase">
                  {BRAND.productName} — Full Flat Label Artwork
                </h3>
                <p className="text-xs text-slate-400">
                  Pre-launch packaging proof • Blueberry Blast™ (300 g / 30 Servings)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLabelModalOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close label preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white border border-white/10">
              <img
                src="/images/beastamp-label.jpeg"
                alt="BEAST AMP Blueberry Blast Full Flat Packaging Label"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
