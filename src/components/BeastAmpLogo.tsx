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
      {/* Sharp Lightning-B Emblem echoing the actual tub artwork */}
      <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1220] to-[#050810] border border-sky-400/40 shadow-md shadow-blue-500/25 group-hover:scale-105 group-hover:border-sky-300 transition-all duration-200 shrink-0">
        <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M11 6H22.5L29 10.5L23.5 17.5L28 22L21.5 30H9L12.5 22.5L8 20L11 6Z"
            fill="#0F172A"
            stroke="#38BDF8"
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
              <stop offset="0.45" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#0066FF" />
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
          <span className="text-2xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-blue-400">
            AMP
          </span>
          <span className="text-[10px] font-bold not-italic text-sky-400 -translate-y-2">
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
