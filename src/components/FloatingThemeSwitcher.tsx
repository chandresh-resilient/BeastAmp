"use client";

import React from "react";
import ThemeToggle from "./ThemeToggle";

/**
 * Floating bottom-right theme dock keeping the top header completely clean
 * while allowing instant one-tap switching on both desktop and mobile.
 */
export default function FloatingThemeSwitcher() {
  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 rounded-2xl p-1 shadow-2xl backdrop-blur-xl"
      style={{
        boxShadow: "0 10px 35px rgba(0,0,0,0.6), 0 0 22px var(--accent-glow-2)",
      }}
    >
      <ThemeToggle />
    </div>
  );
}
