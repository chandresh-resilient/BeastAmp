import React from "react";
import Link from "next/link";

interface BeastAmpLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export default function BeastAmpLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BeastAmpLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group whitespace-nowrap shrink-0 ${className}`}
      aria-label="BEAST AMP Home"
    >
      {/* Sharp Lightning-B Emblem echoing the tub artwork & syncing with active energy theme */}
      <div
        className="relative w-10 h-10 flex items-center justify-center rounded-xl border shadow-md group-hover:scale-105 transition-all duration-200 shrink-0"
        style={{
          background: "linear-gradient(135deg, var(--bg-card), var(--bg-main))",
          borderColor: "var(--border-accent)",
          boxShadow: "0 0 18px var(--accent-glow-2)",
        }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M11 6H22.5L29 10.5L23.5 17.5L28 22L21.5 30H9L12.5 22.5L8 20L11 6Z"
            fill="#0F172A"
            style={{ stroke: "var(--accent-secondary)" }}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M21 5L13.5 17.5H19L14.5 30L25 15.5H19L21 5Z"
            fill="url(#beast-bolt-grad)"
          />
          <defs>
            <linearGradient id="beast-bolt-grad" x1="14" y1="5" x2="24" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.45" style={{ stopColor: "var(--accent-secondary)" }} />
              <stop offset="1" style={{ stopColor: "var(--accent-primary)" }} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1 italic font-display tracking-tight">
          <span
            className={`text-2xl font-black uppercase ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            BEAST
          </span>
          <span className="text-2xl font-black uppercase theme-text-grad">
            AMP
          </span>
          <span
            className="text-[10px] font-bold not-italic -translate-y-2"
            style={{ color: "var(--accent-secondary)" }}
          >
            ™
          </span>
        </div>
        {!compact && (
          <span
            className={`hidden xl:block text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5 ${
              isLight ? "text-slate-500" : "text-slate-400"
            }`}
          >
            Sports Nutrition
          </span>
        )}
      </div>
    </Link>
  );
}
