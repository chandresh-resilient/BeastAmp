import React from "react";
import Link from "next/link";
import BeastBMark from "./BeastBMark";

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
      className={`inline-flex items-center gap-1.5 group whitespace-nowrap shrink-0 ${className}`}
      aria-label="BEAST AMP Home"
    >
      {/* Matching-size electrifying Lightning-B mark straight from the box label */}
      <BeastBMark
        variant={variant}
        className="h-11 w-auto group-hover:scale-110 transition-transform duration-200"
      />

      {/* Wordmark echoing the stacked/bold box typography */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1 italic font-display tracking-tight">
          <span className="sr-only">B</span>
          <span
            className={`text-2xl font-black uppercase ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            EAST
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
