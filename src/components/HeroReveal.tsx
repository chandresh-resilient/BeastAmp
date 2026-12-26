"use client";

import React, { useEffect, useState } from "react";

type RevealVariant = "lift" | "slide-right" | "pop";

interface HeroRevealProps {
  children: React.ReactNode;
  /** Delay in ms before the element animates in (default 1500ms) */
  delayMs?: number;
  /** Entrance animation style */
  variant?: RevealVariant;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  lift: "opacity-0 translate-y-10 scale-[0.94]",
  "slide-right": "opacity-0 translate-x-12 scale-[0.9]",
  pop: "opacity-0 translate-y-6 scale-75",
};

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  lift: "opacity-100 translate-y-0 scale-100",
  "slide-right": "opacity-100 translate-x-0 scale-100",
  pop: "opacity-100 translate-y-0 scale-100",
};

/**
 * Lets visitors soak in the full animated background stage first,
 * then brings in hero boxes and the tub showcase with snappy spring animations.
 */
export default function HeroReveal({
  children,
  delayMs = 1500,
  variant = "lift",
  className = "",
}: HeroRevealProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs]);

  return (
    <div
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1.25,0.36,1)] will-change-transform ${
        visible ? VISIBLE_CLASSES[variant] : `${HIDDEN_CLASSES[variant]} pointer-events-none`
      } ${className}`}
    >
      {children}
    </div>
  );
}
