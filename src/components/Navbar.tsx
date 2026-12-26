"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BeastAmpLogo from "./BeastAmpLogo";
import { Menu, X, ShieldCheck, ArrowUpRight, Zap } from "lucide-react";

const NAV_ITEMS = [
  { label: "Formula", href: "/formula" },
  { label: "Nutrition", href: "/#nutrition" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Verify Product", href: "/verify", badge: true },
  { label: "Launch Drop", href: "/shop" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#050810]/92 backdrop-blur-xl border-b border-sky-500/20 shadow-lg shadow-black/40"
          : "bg-[#050810]/75 backdrop-blur-md border-b border-white/5"
      }`}
    >
      {/* Slim Launch Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-950 via-[#0b1f44] to-blue-950 border-b border-sky-400/15 py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium text-sky-200 tracking-wide whitespace-nowrap overflow-hidden">
          <Zap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="truncate">
            <strong className="text-white">BLUEBERRY BLAST™</strong> Launch Edition — Direct Store &amp; QR Verification Coming Soon
          </span>
          <span className="hidden sm:inline text-sky-500/60">•</span>
          <Link
            href="/#waitlist"
            className="hidden sm:inline-flex items-center gap-1 font-bold text-sky-300 hover:text-white underline underline-offset-2 shrink-0"
          >
            Join Early Access
          </Link>
        </div>
      </div>

      {/* Main Navigation — Streamlined & Uncluttered on 14-15" Laptops */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        <BeastAmpLogo />

        {/* Desktop Links (5 neat single-line items) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href !== "/" &&
              !item.href.startsWith("/#") &&
              pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-sm font-semibold tracking-wide whitespace-nowrap transition-colors inline-flex items-center gap-1.5 ${
                  isActive
                    ? "text-sky-400"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {item.badge && (
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Single Clean Right CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/#waitlist"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-sm font-bold tracking-wide shadow-md shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-95 whitespace-nowrap"
          >
            <span>Get Early Access</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#070d19] border-t border-sky-500/15 px-4 pt-3 pb-6 space-y-1.5 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-slate-100 hover:bg-sky-500/10 hover:text-sky-300 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                {item.badge && <ShieldCheck className="w-4 h-4 text-sky-400" />}
                {item.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-500" />
            </Link>
          ))}
          <div className="pt-3">
            <Link
              href="/#waitlist"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-base shadow-lg shadow-blue-600/30"
            >
              <span>Join Early Access Waitlist</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
