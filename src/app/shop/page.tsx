"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingBag,
  CheckCircle2,
  MessageCircle,
  Mail,
  Store,
  AlertCircle,
  Sparkles,
  QrCode,
} from "lucide-react";
import WaitlistForm from "@/components/WaitlistForm";
import BeastBMark from "@/components/BeastBMark";
import { BRAND, UPCOMING_FLAVORS } from "@/data/productData";

export default function ShopPreviewPage() {
  const [selectedPack, setSelectedPack] = useState<"single" | "duo">("single");
  const [bizName, setBizName] = useState("");
  const [bizCity, setBizCity] = useState("");
  const [bizPhone, setBizPhone] = useState("");
  const [bizError, setBizError] = useState("");

  const buildWholesaleMessage = () =>
    `Hi BEAST AMP™ Wholesale Team!\n\nWe are interested in stocking ${BRAND.productName} (${BRAND.flavor}).\n\n• Gym / Store Name: ${bizName.trim()}\n• City: ${bizCity.trim()}\n• Contact Phone: ${bizPhone.trim()}\n\nPlease share launch pricing, MOQ, and distributor details.`;

  const validateWholesale = () => {
    if (!bizName.trim()) {
      setBizError("Please enter your Gym or Store name.");
      return false;
    }
    if (bizPhone.replace(/\D/g, "").length < 10) {
      setBizError("Please enter a valid 10-digit phone number.");
      return false;
    }
    setBizError("");
    return true;
  };

  const handleWholesaleWhatsApp = () => {
    if (!validateWholesale()) return;
    window.open(
      `https://wa.me/${BRAND.phoneInternational}?text=${encodeURIComponent(buildWholesaleMessage())}`,
      "_blank"
    );
  };

  const handleWholesaleEmail = () => {
    if (!validateWholesale()) return;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `[Wholesale / Gym Inquiry] ${bizName.trim()} - BEAST AMP`
    )}&body=${encodeURIComponent(buildWholesaleMessage())}`;
  };

  return (
    <div className="bg-[#050810] min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <span className="block w-fit px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-mono font-bold uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
            Direct Store Coming Soon
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase text-white tracking-tight">
            Launch Drop Preview
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Online checkout is launching with Batch 001. Preview our flagship SKU below and reserve early-access priority for launch-day pricing.
          </p>
        </div>

        {/* Product Preview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-sky-400/30 bg-[#0b1220] amp-glow">
              <img
                src="/images/beastamp-tub.jpeg"
                alt="BEAST AMP Blueberry Blast 300g Pre-Workout Tub"
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded bg-blue-600/25 border border-sky-400/40 text-sky-200 font-bold">
                  30 Servings
                </span>
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
                  Net Wt. 300 g
                </span>
                <span className="px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-bold">
                  Launch Edition
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
                <span className="inline-flex items-baseline whitespace-nowrap">
                  <BeastBMark inline className="h-[1.04em] w-auto" />
                  <span className="sr-only">B</span>
                  <span>EAST AMP™</span>
                </span>{" "}
                Pre-Workout
              </h2>
              <p className="text-sky-400 font-semibold">{BRAND.flavor}</p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {BRAND.description} Open-label actives including 3 g Beta-Alanine, 2 g Creatine Monohydrate, 2 g L-Arginine, 1 g L-Citrulline Malate, 200 mg Caffeine &amp; 14 mg Vitamin B3.
            </p>

            {/* Pack Selector Preview */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Select Pack (Preview)
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPack("single")}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedPack === "single"
                      ? "bg-blue-600/20 border-sky-400 text-white"
                      : "bg-[#0b1220] border-white/10 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <div className="font-bold text-base">1 Tub • 30 Servings</div>
                  <div className="text-xs font-mono text-sky-300 mt-1">MRP Announced Soon</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPack("duo")}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedPack === "duo"
                      ? "bg-blue-600/20 border-sky-400 text-white"
                      : "bg-[#0b1220] border-white/10 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <div className="font-bold text-base">2 Tubs • 60 Servings</div>
                  <div className="text-xs font-mono text-emerald-300 mt-1">Bundle Savings Soon</div>
                </button>
              </div>
            </div>

            {/* Flavor Matrix Preview */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Flavors
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {UPCOMING_FLAVORS.map((fl) => (
                  <div
                    key={fl.name}
                    className={`p-3 rounded-xl border text-xs ${
                      fl.available
                        ? "bg-blue-600/15 border-sky-400/50 text-white"
                        : "bg-white/[0.02] border-white/10 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${fl.accent}`} />
                      <span className="truncate">{fl.name}</span>
                    </div>
                    <div className="text-[10px] font-mono uppercase mt-1 opacity-75">
                      {fl.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Waitlist CTA */}
            <div className="p-6 rounded-3xl bg-[#0b1220] border border-sky-400/25 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-sky-300">
                <Sparkles className="w-4 h-4" />
                <span>Reserve {selectedPack === "single" ? "Single Tub" : "2-Tub Stack"} Launch Alert</span>
              </div>
              <WaitlistForm compact />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Manufactured by {BRAND.manufacturer}
              </span>
              <Link
                href="/verify"
                className="inline-flex items-center gap-1.5 text-sky-300 hover:underline font-semibold"
              >
                <QrCode className="w-4 h-4" />
                <span>Verify Product Authenticity</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Wholesale & Gym Partnership Section */}
        <section
          id="wholesale"
          className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0b1220] to-[#070d19] border border-white/10 space-y-6 scroll-mt-24"
        >
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-400">
              <Store className="w-4 h-4" />
              B2B &amp; Retail Launch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
              Stock BEAST AMP™ At Your Gym or Store
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Interested in becoming an authorized launch partner, trainer affiliate, or retail distributor? Reach our team directly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Gym / Supplement Store Name *"
              value={bizName}
              onChange={(e) => {
                setBizName(e.target.value);
                if (bizError) setBizError("");
              }}
              className="px-4 py-3.5 rounded-xl bg-[#050810] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <input
              type="text"
              placeholder="City / State"
              value={bizCity}
              onChange={(e) => setBizCity(e.target.value)}
              className="px-4 py-3.5 rounded-xl bg-[#050810] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp Number *"
              value={bizPhone}
              onChange={(e) => {
                setBizPhone(e.target.value);
                if (bizError) setBizError("");
              }}
              className="px-4 py-3.5 rounded-xl bg-[#050810] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          {bizError && (
            <p className="text-sm text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{bizError}</span>
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleWholesaleWhatsApp}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={handleWholesaleEmail}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-bold text-sm cursor-pointer transition-colors"
            >
              <Mail className="w-4 h-4 text-sky-400" />
              <span>Send Official Email Inquiry</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
