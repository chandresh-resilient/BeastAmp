"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BeastAmpLogo from "./BeastAmpLogo";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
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
  const { meta, beastMode } = useTheme();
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
          ? "backdrop-blur-xl border-b shadow-lg shadow-black/50"
          : "backdrop-blur-md border-b border-white/5"
      }`}
      style={{
        backgroundColor: scrolled
          ? "color-mix(in srgb, var(--bg-main) 92%, transparent)"
          : "color-mix(in srgb, var(--bg-main) 78%, transparent)",
        borderBottomColor: scrolled ? "var(--border-soft)" : undefined,
      }}
    >
      {/* Slim Launch Announcement Bar */}
      <div className="theme-strip border-b py-1.5 px-4 text-center transition-all duration-500">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium text-slate-200 tracking-wide whitespace-nowrap overflow-hidden">
          <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--accent-secondary)" }} />
          <span className="truncate">
            <strong className="text-white">
              {beastMode ? "BEAST MODE: UNLEASHED • NO MERCY" : meta.badgeText}
            </strong>{" "}
            — Blueberry Blast™ 300 g &amp; QR Verification Live at beastamp.in
          </span>
          <span className="hidden sm:inline opacity-40">•</span>
          <Link
            href="/#waitlist"
            className="hidden sm:inline-flex items-center gap-1 font-bold underline underline-offset-2 shrink-0"
            style={{ color: "var(--accent-text)" }}
          >
            Join Early Access
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3">
        <BeastAmpLogo />

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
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
                  isActive ? "text-white" : "text-slate-200 hover:text-white"
                }`}
              >
                {item.badge && (
                  <ShieldCheck
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: "var(--accent-secondary)" }}
                  />
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 theme-bar rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Theme Switcher + Right CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <Link
            href="/#waitlist"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl theme-cta text-xs sm:text-sm font-extrabold tracking-wide transition-all hover:scale-[1.03] active:scale-95 whitespace-nowrap"
          >
            <span>Early Access</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 pt-4 pb-6 space-y-2 shadow-2xl"
          style={{
            backgroundColor: "var(--bg-alt)",
            borderColor: "var(--border-soft)",
          }}
        >
          <div className="pb-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mb-1.5 px-1">
              Select Energy Theme
            </div>
            <ThemeToggle fullWidth />
          </div>

          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-slate-100 hover:bg-white/10 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                {item.badge && (
                  <ShieldCheck className="w-4 h-4" style={{ color: "var(--accent-secondary)" }} />
                )}
                {item.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-500" />
            </Link>
          ))}
          <div className="pt-3">
            <Link
              href="/#waitlist"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl theme-cta font-extrabold text-base"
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
