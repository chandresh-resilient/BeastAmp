import React from "react";
import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  QrCode,
  Sparkles,
  CheckCircle2,
  Droplets,
  AlertTriangle,
  ThermometerSnowflake,
  ShoppingBag,
  FlaskConical,
  Award,
} from "lucide-react";
import IntensityMeters from "@/components/IntensityMeters";
import IngredientExplorer from "@/components/IngredientExplorer";
import WaitlistForm from "@/components/WaitlistForm";
import FaqAccordion from "@/components/FaqAccordion";
import HeroBackdrop from "@/components/HeroBackdrop";
import TubShowcase from "@/components/TubShowcase";
import BeastModeControls from "@/components/BeastModeControls";
import BeastBMark from "@/components/BeastBMark";
import HeroReveal from "@/components/HeroReveal";
import ThemeMonsterPanel from "@/components/ThemeMonsterPanel";
import HeroAudio from "@/components/HeroAudio";
import { BRAND, USAGE_STEPS, UPCOMING_FLAVORS } from "@/data/productData";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section
        id="hero-top"
        className="relative overflow-hidden bg-[#050810] border-b border-white/10 min-h-[600px] lg:min-h-[680px] flex items-center"
      >
        {/* Dual-Theme Animated Atmospheric Backdrop + Rising Embers */}
        <HeroBackdrop />
        {/* Theme-Matched Ambient Audio Toggle (Top Section Only) */}
        <HeroAudio />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left: Crisp Readable Hero Copy (reveals after 1.5s so visitor enjoys full background animation first) */}
            <HeroReveal
              delayMs={1500}
              className="order-1 lg:col-span-7 space-y-6 rounded-3xl lg:p-8 lg:bg-black/26 lg:backdrop-blur-[3px] lg:border lg:border-white/10 lg:shadow-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-bold uppercase tracking-[0.16em] backdrop-blur-md"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--accent-primary) 18%, transparent)",
                  borderColor: "var(--border-accent)",
                  color: "var(--accent-text)",
                }}
              >
                <Zap className="w-3.5 h-3.5" style={{ color: "var(--accent-secondary)" }} />
                <span>Turn On Beast Mode • {BRAND.flavor}</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
                Turn On{" "}
                <span className="inline-flex items-baseline whitespace-nowrap">
                  <BeastBMark inline className="h-[1.06em] w-auto" />
                  <span className="sr-only">B</span>
                  <span className="theme-text-grad amp-glow-text">
                    EAST MODE.
                  </span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {BRAND.description} Built on a <strong className="text-white">100% transparent open label</strong> — zero proprietary blends, zero added sugar, and dialed-in clinical performance actives.
              </p>

              {/* Interactive Beast Mode Unleashed Switch (Jungle / Gorilla × Godzilla Theme) */}
              <BeastModeControls />

              {/* Key Dose Pills — staggered animated box pop-in right after hero banner */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 max-w-xl">
                {[
                  { val: "200 mg", label: "Caffeine" },
                  { val: "3 g", label: "Beta-Alanine" },
                  { val: "2 g", label: "Creatine" },
                  { val: "30", label: "Servings" },
                ].map((stat, idx) => (
                  <HeroReveal key={stat.label} delayMs={1650 + idx * 110} variant="pop">
                    <div
                      className="p-3 rounded-xl bg-black/55 backdrop-blur-md border transition-colors hover:scale-[1.04]"
                      style={{
                        borderColor: "var(--border-soft)",
                        boxShadow: "0 0 18px var(--accent-glow-2)",
                      }}
                    >
                      <div
                        className="font-mono text-xl font-bold"
                        style={{ color: "var(--accent-text)" }}
                      >
                        {stat.val}
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-200 mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  </HeroReveal>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="#nutrition"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl theme-cta font-extrabold text-sm sm:text-base transition-all hover:scale-[1.03] active:scale-95"
                >
                  <FlaskConical className="w-4 h-4" />
                  <span>Explore The Formula</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-black/55 hover:bg-white/10 text-white border border-white/25 hover:border-white/50 font-bold text-sm sm:text-base transition-all backdrop-blur-md"
                >
                  <QrCode className="w-4 h-4" style={{ color: "var(--accent-secondary)" }} />
                  <span>Verify Product</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-200 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  0 mg Added Sugar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Manufactured by {BRAND.manufacturer}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <ShieldCheck className="w-4 h-4" style={{ color: "var(--accent-secondary)" }} />
                  FSSAI {BRAND.fssai}
                </span>
              </div>
            </HeroReveal>

            {/* Right: Larger Blended Multi-Rendition Tub Showcase (slides & pops in from right at 1.75s) */}
            <HeroReveal
              delayMs={1750}
              variant="slide-right"
              className="order-2 lg:col-span-5 relative flex items-center justify-center lg:justify-end"
            >
              <TubShowcase />
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. TRUST MARQUEE / SPEC STRIP */}
      <section className="bg-[#091121] border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { top: "ZERO", bottom: "Proprietary Blends" },
              { top: "ZERO", bottom: "Added Sugar & Cholesterol" },
              { top: "100% RDA", bottom: "Vitamin B3 (14 mg)" },
              { top: "FSSAI", bottom: `Lic. ${BRAND.fssai}` },
            ].map((b) => (
              <div key={b.bottom} className="space-y-0.5">
                <div className="font-display text-xl sm:text-2xl font-bold text-sky-400 tracking-wide">
                  {b.top}
                </div>
                <div className="text-xs text-slate-400 font-medium">{b.bottom}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PERFORMANCE INTENSITY METERS */}
      <section className="py-20 bg-[#050810] amp-grid-bg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Unobstructed Monster / Titan artwork on the LEFT */}
            <div className="lg:col-span-5">
              <ThemeMonsterPanel />
            </div>

            <div className="lg:col-span-7 flex flex-col items-start justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-sky-400">
                  Performance Profile
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                  Engineered Across 4 Training Pillars
                </h2>
                <p className="text-slate-400 text-base leading-relaxed">
                  No guessing how hard it hits. Here is exactly how <strong className="text-white">BEAST AMP™</strong> scores on energy, laser focus, muscle pumps, and endurance output.
                </p>
              </div>
              <Link
                href="/formula"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300 whitespace-nowrap"
              >
                <span>Deep-Dive Science</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <IntensityMeters />
        </div>
      </section>

      {/* 4. RADICAL LABEL TRANSPARENCY (CLINICAL LIGHT CONTRAST SECTION) */}
      <section
        id="nutrition"
        className="py-20 sm:py-24 bg-[#f4f7fb] text-slate-900 border-b border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              <Award className="w-3.5 h-3.5" />
              Radical Label Transparency
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-slate-950 tracking-tight">
              Every Milligram. Zero Secrets.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Click any ingredient below to inspect its exact dosage, onset window, and performance role — or flip to the clinical Nutrition Facts panel straight from our 300 g tub.
            </p>
          </div>

          <IngredientExplorer />
        </div>
      </section>

      {/* 5. FLAVOR SPOTLIGHT: BLUEBERRY BLAST™ */}
      <section className="py-20 sm:py-24 bg-[#050810] relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-sky-400/25 shadow-2xl shadow-blue-950/60">
                <img
                  src="/images/blueberry-splash.jpg"
                  alt="Fresh blueberries splashing in cold electric-blue water"
                  className="w-full h-auto block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="px-3 py-1.5 rounded-full bg-blue-600/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider">
                    Launch Flavor #01
                  </span>
                  <span className="text-xs font-mono text-sky-200 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                    Mixes in 15 sec
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-sky-400">
                Taste Profile
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                {BRAND.flavor}
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Pre-workout shouldn&apos;t taste like bitter chalk. <strong className="text-white">{BRAND.flavor}</strong> delivers a sharp, wild-blueberry punch with an icy, clean finish — designed to go down smoothly in 250–300 ml of chilled water with zero added sugar.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { title: "Wild Blueberry Crisp", desc: "Balanced sweet-tart flavor profile" },
                  { title: "Smooth Mixability", desc: "Clean dissolve in cold water" },
                  { title: "4.84 kcal / Scoop", desc: "Macro-friendly for cut & bulk" },
                  { title: "0 mg Added Sugar", desc: "Naturally & artificially flavoured" },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="p-4 rounded-2xl bg-[#0b1220] border border-white/10"
                  >
                    <div className="text-sm font-bold text-white">{f.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{f.desc}</div>
                  </div>
                ))}
              </div>

              {/* Upcoming Flavors Teaser */}
              <div className="pt-2 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Flavor Pipeline
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {UPCOMING_FLAVORS.map((fl) => (
                    <div
                      key={fl.name}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold ${
                        fl.available
                          ? "bg-blue-600/20 border-sky-400/50 text-white"
                          : "bg-white/[0.03] border-white/10 text-slate-400"
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${fl.accent}`}
                      />
                      <span>{fl.name}</span>
                      <span className="text-[10px] font-mono uppercase opacity-75">
                        {fl.available ? "LIVE" : "SOON"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW TO FUEL (3-STEP PROTOCOL) */}
      <section
        id="how-it-works"
        className="py-20 sm:py-24 bg-[#070d19] border-b border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-sky-400">
                  How To Fuel
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                  One Scoop. 30 Minutes. Full Power.
                </h2>
              </div>

              <div className="space-y-4">
                {USAGE_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="flex gap-5 p-5 rounded-2xl bg-[#0b1220] border border-white/10 hover:border-sky-400/35 transition-colors"
                  >
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-sky-300 to-blue-600 shrink-0">
                      {s.step}
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-white uppercase">
                          {s.title}
                        </h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/20">
                          {s.subtitle}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Warning & Storage Boxes from real label */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/25 flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-100/90 leading-relaxed">
                    <strong className="text-amber-300 uppercase block mb-0.5">Warning</strong>
                    {BRAND.warning}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex gap-3">
                  <ThermometerSnowflake className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-sky-100/90 leading-relaxed">
                    <strong className="text-sky-300 uppercase block mb-0.5">Storage</strong>
                    {BRAND.storage}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-sky-400/25 shadow-2xl">
                <img
                  src="/images/action-shaker.jpg"
                  alt="Matte black shaker filled with iced blue BEAST AMP pre-workout drink beside dosing scoop"
                  className="w-full h-auto block"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-xs font-mono text-sky-200">
                  <Droplets className="w-3.5 h-3.5 text-sky-400" />
                  250–300 ml Cold Water
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. QR AUTHENTICITY VERIFICATION */}
      <section className="py-20 bg-[#050810] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#0b1730] via-[#070f20] to-[#050810] border border-sky-400/35 p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Anti-Counterfeit Protection
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
                  Verify Your Box In Seconds
                </h2>
                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  Fake supplements put athletes at risk. Every authentic <strong className="text-white">BEAST AMP™</strong> unit carries a <strong className="text-sky-300">unique serialized QR seal</strong> — scan directly with your phone camera (no app required) to confirm batch origin, NutrigenX manufacture, and repeat-scan safety.
                </p>
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/verify"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/40 transition-all"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Verify My Product</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 font-bold text-sm transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4 text-sky-400" />
                    <span>Preview Launch Store</span>
                  </Link>
                </div>
              </div>

              {/* Stylized QR Card Graphic */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-64 p-6 rounded-3xl bg-white text-slate-950 shadow-2xl shadow-blue-950/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-700">
                      Security Seal
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Authentic
                    </span>
                  </div>
                  <div className="relative aspect-square rounded-2xl bg-slate-100 border-2 border-slate-900 flex items-center justify-center overflow-hidden">
                    <QrCode className="w-36 h-36 text-slate-900" strokeWidth={1.5} />
                    <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent animate-scan-line" />
                  </div>
                  <div className="text-center">
                    <div className="font-mono text-xs font-bold text-slate-900">
                      12-Digit Serial Check
                    </div>
                    <div className="text-[10px] text-slate-500">
                      No app needed • {BRAND.domain}/verify
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LAUNCH EARLY-ACCESS WAITLIST */}
      <section
        id="waitlist"
        className="py-20 sm:py-24 bg-[#070d19] border-b border-white/10 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              Direct Store Launching Soon
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
              Get First Access to Batch 001
            </h2>
            <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Be the first to know when direct online ordering goes live, unlock launch-day pricing on <strong className="text-white">{BRAND.flavor}</strong>, and vote on Drop #2 flavors.
            </p>
          </div>

          <div className="p-6 sm:p-9 rounded-3xl bg-[#0b1220] border border-sky-400/25 shadow-2xl">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="py-20 sm:py-24 bg-[#050810]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-sky-400">
              Questions &amp; Answers
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white tracking-tight">
              Before You Take Scoop #1
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
