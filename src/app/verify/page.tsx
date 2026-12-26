import React, { Suspense } from "react";
import Link from "next/link";
import { ShieldCheck, QrCode, ArrowLeft, Smartphone, Lock, FileCheck2 } from "lucide-react";
import VerifyClient from "./VerifyClient";
import { BRAND } from "@/data/productData";

export const metadata = {
  title: "Verify My Product | QR Authenticity Check | BEAST AMP™",
  description:
    "Verify the authenticity of your BEAST AMP™ Pre-Workout tub by entering the serial code or scanning the QR seal on the box. Zero app download required.",
  alternates: {
    canonical: "/verify",
  },
};

export default function VerifyPage() {
  return (
    <div className="bg-[#050810] min-h-screen py-14 sm:py-20 amp-grid-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            Authenticity Verification Portal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-white tracking-tight">
            Verify My Product
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Every genuine retail <strong className="text-white">BEAST AMP™</strong> box is designed to ship with a serialized QR security seal. Scan it with your phone camera or enter the code below to confirm authenticity in seconds.
          </p>
        </div>

        {/* Interactive Client */}
        <Suspense
          fallback={
            <div className="p-10 rounded-3xl bg-[#0b1220] border border-white/10 text-center text-slate-400 font-mono text-sm">
              Loading verification portal...
            </div>
          }
        >
          <VerifyClient />
        </Suspense>

        {/* How QR Security Works (Ready-for-Production Architecture) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          {[
            {
              icon: Smartphone,
              title: "Zero-App Friction",
              desc: `Point any iPhone or Android camera at the box QR seal to land directly on ${BRAND.domain}/verify?code=YOUR_SERIAL.`,
            },
            {
              icon: Lock,
              title: "Duplicate-Scan Protection",
              desc: "Once linked to our live serial database, cloned stickers scanned repeatedly trigger an instant amber caution.",
            },
            {
              icon: FileCheck2,
              title: "Batch & Lab Traceability",
              desc: "Displays manufacturing date, expiry, NutrigenX origin, FSSAI license, and downloadable batch lab reports.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#0b1220] border border-white/10 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white uppercase">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Subtle Developer Note for going live */}
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs text-slate-400 leading-relaxed flex items-start gap-3">
          <QrCode className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-200">Built for Seamless Future Upgrade:</strong>{" "}
            This page is static-ready today and structured around a single resolver module (<code className="font-mono text-sky-300">src/lib/verifyProduct.ts</code>). When Batch 001 ships with printed QR stickers, swap that function to call your real serial API — zero UI redesign required.
          </div>
        </div>
      </div>
    </div>
  );
}
