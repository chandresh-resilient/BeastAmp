import React, { useId } from "react";

interface BeastBMarkProps {
  /** Height/size class e.g. "h-10", "h-[1.05em]", "h-12" */
  className?: string;
  /** Use true when embedded inline inside text like "Beast Mode" or "BEAST AMP™" */
  inline?: boolean;
  /** High-contrast dark outline variant for light backgrounds */
  variant?: "dark" | "light";
}

/**
 * Electrifying razor-sharp Lightning "B" mark traced from the official
 * BEAST AMP™ box label artwork, synced dynamically to the active energy theme.
 */
export default function BeastBMark({
  className = "h-11 w-auto",
  inline = false,
  variant = "dark",
}: BeastBMarkProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `beast-b-fill-${uid}`;
  const boltGradId = `beast-b-bolt-${uid}`;
  const glowId = `beast-b-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 116 112"
      fill="none"
      aria-hidden="true"
      className={`${
        inline ? "inline-block align-[-0.14em] -mr-[0.06em]" : "block shrink-0"
      } animate-electric-b ${className}`}
      style={{
        filter:
          variant === "light"
            ? "drop-shadow(0 2px 6px rgba(15,23,42,0.28))"
            : "drop-shadow(0 0 10px var(--accent-glow)) drop-shadow(0 0 18px var(--accent-glow-2))",
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="6" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: variant === "light" ? "#050810" : "#ffffff" }} />
          <stop offset="32%" style={{ stopColor: "var(--accent-secondary)" }} />
          <stop offset="72%" style={{ stopColor: "var(--accent-primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--accent-tertiary)" }} />
        </linearGradient>
        <linearGradient id={boltGradId} x1="48" y1="18" x2="26" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E0F2FE" />
          <stop offset="100%" style={{ stopColor: "var(--accent-secondary)" }} />
        </linearGradient>
        <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer razor-sharp swept "B" silhouette matching the box label */}
      <path
        d="M32 24 L110 4 L72 34 C81 36 86 43 80 51 C76 55 70 57 62 58 C78 58 88 66 78 79 C69 90 36 102 6 108 L26 78 L18 76 L26 52 L17 48 Z"
        fill={`url(#${gradId})`}
        stroke={variant === "light" ? "#050810" : "var(--accent-secondary)"}
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />

      {/* Sharp upper bowl cutout (slanted wedge echoing the label B) */}
      <path
        d="M50 32 L78 21 L63 40 L45 43 Z"
        fill={variant === "light" ? "#FFFFFF" : "#06090c"}
      />

      {/* Sharp lower bowl cutout */}
      <path
        d="M44 65 L66 64 C69 64 70 69 66 74 L39 84 Z"
        fill={variant === "light" ? "#FFFFFF" : "#06090c"}
      />

      {/* Electrifying white-hot lightning bolt cutting through the spine */}
      <path
        d="M50 18 L24 54 L41 54 L23 94 L59 47 L42 47 L58 18 Z"
        fill={`url(#${boltGradId})`}
        stroke={variant === "light" ? "#050810" : "#050810"}
        strokeWidth="1.2"
        strokeLinejoin="miter"
        filter={`url(#${glowId})`}
      />

      {/* Crisp crackling electric sparks around the razor wing */}
      <path
        d="M84 10 L96 5 L90 14 M11 66 L5 71 L13 73"
        stroke={variant === "light" ? "var(--accent-primary)" : "#FFFFFF"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  );
}
