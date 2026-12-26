import React from "react";
import Link from "next/link";
import { FlaskConical, ArrowLeft, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import IntensityMeters from "@/components/IntensityMeters";
import IngredientExplorer from "@/components/IngredientExplorer";
import BeastBMark from "@/components/BeastBMark";
import { BRAND } from "@/data/productData";

export const metadata = {
  title: "Full Formula & Nutrition Facts | BEAST AMP™ Pre-Workout",
  description:
    "Inspect every milligram in BEAST AMP™ Blueberry Blast™ Pre-Workout: 3 g Beta-Alanine, 2 g Creatine Monohydrate, 2 g L-Arginine, 1 g L-Citrulline Malate, 200 mg Caffeine, 14 mg Vitamin B3, and 5 mg Piperine.",
  alternates: {
    canonical: "/formula",
  },
};

export default function FormulaPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-[#050810] border-b border-white/10 py-16 sm:py-20 amp-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-mono font-bold uppercase tracking-wider">
              <FlaskConical className="w-3.5 h-3.5" />
              Open-Label Science Breakdown
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase text-white tracking-tight">
              The Complete{" "}
              <span className="inline-flex items-baseline whitespace-nowrap">
                <BeastBMark inline className="h-[1.05em] w-auto" />
                <span className="sr-only">B</span>
                <span>EAST AMP™</span>
              </span>{" "}
              Formula
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              No proprietary blends hiding behind a single total weight. Every single 10 g scoop delivers transparent, balanced dosages designed for clean energy, laser focus, muscle pumps, and endurance output.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-mono text-slate-300 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Serving: {BRAND.servingSize}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {BRAND.servingsPerContainer} Servings ({BRAND.netWeight})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              FSSAI: {BRAND.fssai}
            </span>
          </div>
        </div>
      </section>

      {/* Intensity Ratings */}
      <section className="py-16 bg-[#070d19] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-sky-400 font-bold">
              Formula Matrix
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase text-white mt-1">
              How Each System Works Together
            </h2>
          </div>
          <IntensityMeters />
        </div>
      </section>

      {/* Interactive Ingredient & Table */}
      <section className="py-20 bg-[#f4f7fb] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-slate-950">
              Active Ingredient Explorer &amp; Nutrition Panel
            </h2>
            <p className="text-slate-600 text-base">
              Toggle between the interactive ingredient breakdown, the clinical Nutrition Facts table, and the full packaging label.
            </p>
          </div>
          <IngredientExplorer />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#050810] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
            Ready For Batch 001?
          </h2>
          <p className="text-slate-300 text-base">
            Join the launch list to get notified when direct ordering opens, or verify your tub with our anti-counterfeit QR check.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-1">
            <Link
              href="/#waitlist"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30"
            >
              <span>Join Early Access</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/verify"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/20 font-bold text-sm"
            >
              <span>Verify a Product</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
