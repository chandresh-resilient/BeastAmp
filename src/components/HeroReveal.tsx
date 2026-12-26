"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

type RevealVariant = "lift" | "slide-right" | "pop";

interface HeroRevealProps {
  children: React.ReactNode;
  /** Delay in ms before the element smoothly fades in (default 1500ms) */
  delayMs?: number;
  /** Gentle entrance animation style */
  variant?: RevealVariant;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  lift: "opacity-0 translate-y-4 scale-[0.985]",
  "slide-right": "opacity-0 translate-x-6 scale-[0.98]",
  pop: "opacity-0 translate-y-3 scale-95",
};

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  lift: "opacity-100 translate-y-0 scale-100",
  "slide-right": "opacity-100 translate-x-0 scale-100",
  pop: "opacity-100 translate-y-0 scale-100",
};

/**
 * Smooth, shock-free reveal that replays on initial load AND on every theme switch:
 * - 0.0s–1.5s: Base lava/jungle scene loads & monster/titans slowly fade in
 * - 1.5s–3.0s: Banner, dose boxes, and tub showcase gently fade in over 1.5s
 */
export default function HeroReveal({
  children,
  delayMs = 1500,
  variant = "lift",
  className = "",
}: HeroRevealProps) {
  const { themeTransitionKey } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs, themeTransitionKey]);

  return (
    <div
      className={`transition-all duration-[1500ms] ease-out will-change-transform ${
        visible ? VISIBLE_CLASSES[variant] : `${HIDDEN_CLASSES[variant]} pointer-events-none`
      } ${className}`}
    >
      {children}
    </div>
  );
}
