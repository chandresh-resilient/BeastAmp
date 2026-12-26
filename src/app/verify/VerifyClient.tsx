"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  QrCode,
  Search,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Mail,
  RefreshCw,
  Info,
  PackageCheck,
} from "lucide-react";
import {
  verifySerialCode,
  isGlobalVerificationEnabled,
  type VerificationResult,
} from "@/lib/verifyProduct";
import { BRAND } from "@/data/productData";

export default function VerifyClient() {
  const searchParams = useSearchParams();
  const [codeInput, setCodeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const globalLive = isGlobalVerificationEnabled();

  const runCheck = useCallback(async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setErrorMsg("Please enter the batch or serial code printed beside your QR seal.");
      return;
    }
    setErrorMsg("");
    setLoading(true);
    setResult(null);
    try {
      const res = await verifySerialCode(trimmed);
      setResult(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not reach the verification server. Please try again in a moment."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-run if user arrived by scanning a QR link like /verify?code=BA-BB-2026-001
  useEffect(() => {
    const qrCode = searchParams.get("code");
    if (qrCode) {
      setCodeInput(qrCode);
      void runCheck(qrCode);
    }
  }, [searchParams, runCheck]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runCheck(codeInput);
  };

  const reportUrl = `https://wa.me/${BRAND.phoneInternational}?text=${encodeURIComponent(
    `ALERT — Suspected Counterfeit / Duplicate Scan Report\nCode: ${result?.code || codeInput}\nStatus Shown: ${result?.status || "unknown"}\nPlease advise on verifying my BEAST AMP tub.`
  )}`;

  const reportMail = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[Product Verification Alert] Code: ${result?.code || codeInput}`
  )}&body=${encodeURIComponent(
    `Hi BEAST AMP Quality Team,\n\nI scanned/entered the code "${result?.code || codeInput}" and received a "${result?.status || "unverified"}" result.\n\nStore / Seller Name:\nCity:\nPurchase Date:\n\nI can attach photos of the tub seal and batch sticker upon reply.`
  )}`;

  return (
    <div className="space-y-8">
      {/* Verification Input Card */}
      <div className="rounded-3xl bg-[#0b1220] border border-sky-400/30 p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-mono font-bold">
            <Info className="w-3.5 h-3.5" />
            <span>
              {globalLive
                ? "Live Global Registry Active — Single-Scan Protection Across All Devices"
                : "Batch 001 Local Check — Add Supabase Keys for Cross-Device Single-Scan Sync"}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor="serial-input"
            className="block text-sm font-bold text-slate-200 uppercase tracking-wider font-mono"
          >
            Enter Box Serial / Batch Code
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <QrCode className="w-5 h-5 text-sky-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="serial-input"
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value.toUpperCase());
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder="e.g. 1234 5678 9012 or BA-BB-2026-001"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#050810] border border-white/20 text-white font-mono text-base sm:text-lg tracking-wider placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 uppercase"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 disabled:opacity-60 text-white font-bold text-base shadow-lg shadow-blue-600/30 transition-all cursor-pointer shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Verify Product</span>
                </>
              )}
            </button>
          </div>
          {errorMsg && (
            <p className="text-sm text-rose-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </p>
          )}
        </form>

        {/* Interactive Demo Buttons so founders/buyers can preview all 3 UX states */}
        <div className="pt-4 border-t border-white/10 space-y-2.5">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
            Preview Verification States (Try a demo code):
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setCodeInput("BA-BB-2026-001");
                void runCheck("BA-BB-2026-001");
              }}
              className="px-3.5 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-xs font-mono font-bold transition-colors cursor-pointer"
            >
              ✓ Authentic: BA-BB-2026-001
            </button>
            <button
              type="button"
              onClick={() => {
                setCodeInput("BA-BB-2026-DUP");
                void runCheck("BA-BB-2026-DUP");
              }}
              className="px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-300 text-xs font-mono font-bold transition-colors cursor-pointer"
            >
              ⚠ Repeat Scan: BA-BB-2026-DUP
            </button>
            <button
              type="button"
              onClick={() => {
                setCodeInput("FAKE-999999");
                void runCheck("FAKE-999999");
              }}
              className="px-3.5 py-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-300 text-xs font-mono font-bold transition-colors cursor-pointer"
            >
              ✕ Invalid: FAKE-999999
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="p-10 rounded-3xl bg-[#0b1220] border border-sky-400/30 text-center space-y-3">
          <div className="relative w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-400/35 mx-auto flex items-center justify-center overflow-hidden">
            <QrCode className="w-8 h-8 text-sky-300" />
            <div className="absolute inset-x-0 h-1 bg-sky-400 animate-scan-line" />
          </div>
          <p className="font-mono text-sm text-sky-300">
            Checking secure batch registry...
          </p>
        </div>
      )}

      {/* RESULT PANEL */}
      {result && !loading && (
        <div
          className={`rounded-3xl border-2 overflow-hidden shadow-2xl ${
            result.status === "authentic"
              ? "bg-white text-slate-900 border-emerald-500"
              : result.status === "warning_duplicate"
                ? "bg-white text-slate-900 border-amber-500"
                : "bg-white text-slate-900 border-rose-600"
          }`}
        >
          {/* Status Hero Banner */}
          <div
            className={`px-6 py-7 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white ${
              result.status === "authentic"
                ? "bg-gradient-to-r from-emerald-700 to-teal-600"
                : result.status === "warning_duplicate"
                  ? "bg-gradient-to-r from-amber-600 to-orange-600"
                  : "bg-gradient-to-r from-rose-700 to-red-600"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                {result.status === "authentic" && (
                  <ShieldCheck className="w-8 h-8 text-white" />
                )}
                {result.status === "warning_duplicate" && (
                  <AlertTriangle className="w-8 h-8 text-white" />
                )}
                {result.status === "invalid" && (
                  <ShieldAlert className="w-8 h-8 text-white" />
                )}
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-white/85">
                  {result.isDemoPreview ? "Demo Verification Result" : "Official Verification Result"} • {result.verifiedAt}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase mt-0.5">
                  {result.status === "authentic" && "Authentic Product Confirmed"}
                  {result.status === "warning_duplicate" &&
                    (result.previousScans === 1
                      ? "Genuine Barcode — Scanned Previously Only Once"
                      : `Genuine Barcode — Scanned Previously ${result.previousScans} Times`)}
                  {result.status === "invalid" && "Warning: Code Not Recognized"}
                </h2>
                <p className="text-sm text-white/90 mt-1 max-w-xl">
                  {result.status === "authentic" &&
                    (result.isDemoPreview
                      ? `Demo scan verified for ${result.productName} (${result.flavor}).`
                      : `First-time verified scan for authentic ${result.productName} (${result.flavor}) in our Batch 001 registry.`)}
                  {result.status === "warning_duplicate" &&
                    (result.previousScans === 1
                      ? `This product barcode is genuine, but the same barcode has been scanned previously only once${result.firstScannedAt ? ` (first scanned on ${result.firstScannedAt})` : ""}. If you did not scan it earlier, check the tamper seal carefully before consuming.`
                      : `This product barcode is genuine, but the same barcode has been scanned previously ${result.previousScans} times${result.firstScannedAt ? ` (first scanned on ${result.firstScannedAt})` : ""}. Please inspect your safety seal carefully before consuming.`)}
                  {result.status === "invalid" &&
                    "This code does not match any active record in our Batch 001 registry. Do not consume until confirmed by our safety team."}
                </p>
              </div>
            </div>

            {result.status === "authentic" && (
              <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full bg-white text-emerald-800 text-xs font-mono font-bold whitespace-nowrap shadow">
                {result.isDemoPreview ? "Demo Authentic" : "1st Verified Scan"}
              </span>
            )}
            {result.status === "warning_duplicate" && (
              <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full bg-white text-amber-800 text-xs font-mono font-bold whitespace-nowrap shadow">
                {result.previousScans === 1
                  ? "Scanned 1 Time Before"
                  : `Scanned ${result.previousScans} Times Before`}
              </span>
            )}
          </div>

          {/* Body Metadata */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              {[
                { label: "Serial Code", value: result.code, mono: true },
                { label: "Product", value: result.productName },
                { label: "Flavor", value: result.flavor },
                { label: "Batch No.", value: result.batchNumber, mono: true },
                { label: "Mfd / Exp", value: `${result.mfgDate} / ${result.expDate}`, mono: true },
                { label: "Manufacturer", value: result.manufacturer },
                { label: "FSSAI License", value: result.fssai, mono: true },
                ...(result.firstScannedAt
                  ? [{ label: "First Scanned", value: result.firstScannedAt, mono: true }]
                  : []),
              ].map((row) => (
                <div
                  key={row.label}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {row.label}
                  </div>
                  <div
                    className={`mt-1 font-bold text-slate-900 break-words ${
                      row.mono ? "font-mono" : ""
                    }`}
                  >
                    {row.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Traceability Journey */}
            {result.journey.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <PackageCheck className="w-4 h-4 text-blue-600" />
                  Supply Chain Traceability Timeline
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.journey.map((step) => (
                    <div
                      key={step.stage}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                        step.completed
                          ? "bg-emerald-50/70 border-emerald-200"
                          : "bg-amber-50 border-amber-300"
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {step.stage}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {step.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Local Tracking Notice when Supabase env vars are not configured yet */}
            {result.status !== "invalid" && result.isLocalTrackingOnly && !result.isDemoPreview && (
              <p className="text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                Note: Repeat-scan history is currently tracked on <strong>this browser/device only</strong>. Configure <code>NEXT_PUBLIC_SUPABASE_URL</code> &amp; <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (see <code>supabase/README.md</code>) to enable global single-scan enforcement across all phones worldwide.
              </p>
            )}

            {/* Report / Reset Actions */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              {result.status !== "authentic" ? (
                <div className="flex flex-wrap gap-3">
                  <a
                    href={reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Report via WhatsApp</span>
                  </a>
                  <a
                    href={reportMail}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Safety Team</span>
                  </a>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  COA / Lab test PDF link will appear here once Batch 001 testing completes.
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setCodeInput("");
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-blue-700 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Check Another Code</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
