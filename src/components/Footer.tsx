import React from "react";
import Link from "next/link";
import BeastAmpLogo from "./BeastAmpLogo";
import { Mail, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/productData";

export default function Footer() {
  return (
    <footer className="bg-[#04070e] border-t border-white/10 text-slate-300 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BeastAmpLogo />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {BRAND.description} Full transparent label — zero proprietary blends, zero added sugar.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-sky-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>FSSAI: {BRAND.fssai}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/formula" className="text-slate-400 hover:text-sky-400 transition-colors">
                  Full Formula
                </Link>
              </li>
              <li>
                <Link href="/#nutrition" className="text-slate-400 hover:text-sky-400 transition-colors">
                  Nutrition Facts
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-slate-400 hover:text-sky-400 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Future Roadmap */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/verify"
                  className="text-slate-300 hover:text-sky-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Verify My Product (QR)</span>
                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/25">
                    Preview
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="text-slate-300 hover:text-sky-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Online Store</span>
                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                    Soon
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/shop#wholesale"
                  className="text-slate-400 hover:text-sky-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>Gym &amp; Retail Partnerships</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`https://wa.me/${BRAND.phoneInternational}?text=${encodeURIComponent("Hi BEAST AMP team, I have a query about the Blueberry Blast pre-workout launch.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-emerald-400 transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>+91 {BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-slate-300 hover:text-sky-400 transition-colors inline-flex items-center gap-2 break-all"
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-pink-400 transition-colors inline-flex items-center gap-2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>@{BRAND.instagram}</span>
                </a>
              </li>
            </ul>
            <p className="text-xs text-slate-500 pt-1">
              Manufactured by <strong className="text-slate-300">{BRAND.manufacturer}</strong>
            </p>
          </div>
        </div>

        {/* Legal & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p className="max-w-3xl leading-relaxed">
            <strong className="text-slate-400">Disclaimer:</strong> {BRAND.categoryLabel}. {BRAND.warning} *These statements apply to general adult sports nutrition use. Product packaging shown is pre-launch artwork; refer to final printed tub label for batch-specific Mfg., Exp., MRP, and Batch No.
          </p>
          <p className="whitespace-nowrap shrink-0 text-slate-500">
            © {new Date().getFullYear()} {BRAND.name}{BRAND.tm} Sports Nutrition •{" "}
            <a
              href={BRAND.siteUrl}
              className="hover:text-sky-400 transition-colors"
            >
              {BRAND.domain}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
