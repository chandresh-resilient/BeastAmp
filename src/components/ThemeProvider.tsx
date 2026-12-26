"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemeId = "lava" | "apex";

export interface ThemeMeta {
  id: ThemeId;
  shortLabel: string;
  label: string;
  tagline: string;
  badgeText: string;
  heroImage: string;
  preferredTubIndex: number;
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  lava: {
    id: "lava",
    shortLabel: "Lava × Monster",
    label: "Monster & Lava Mix",
    tagline: "Turn on Beast Mode. Small monsters scatter when the Titan wipes the slate.",
    badgeText: "MONSTER × LAVA • TURN ON BEAST MODE",
    heroImage: "/images/hero-monster-lava.jpg",
    preferredTubIndex: 0,
  },
  apex: {
    id: "apex",
    shortLabel: "Gorilla × Godzilla",
    label: "Gorilla vs Godzilla Jungle Storm",
    tagline: "Turn on Beast Mode. Colossal Gorilla vs Godzilla fighting in a lightning storm.",
    badgeText: "GORILLA × GODZILLA • TURN ON BEAST MODE",
    heroImage: "/images/hero-gorilla-godzilla.jpg",
    preferredTubIndex: 0,
  },
};

const STORAGE_KEY = "beastamp-theme";

interface ThemeContextValue {
  theme: ThemeId;
  meta: ThemeMeta;
  beastMode: boolean;
  beastBurstKey: number;
  themeTransitionKey: number;
  setTheme: (next: ThemeId) => void;
  toggleTheme: () => void;
  toggleBeastMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "lava",
  meta: THEMES.lava,
  beastMode: false,
  beastBurstKey: 0,
  themeTransitionKey: 0,
  setTheme: () => {},
  toggleTheme: () => {},
  toggleBeastMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("lava");
  const [beastMode, setBeastMode] = useState(false);
  const [beastBurstKey, setBeastBurstKey] = useState(0);
  const [themeTransitionKey, setThemeTransitionKey] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "lava" || saved === "apex") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
        return;
      }
    } catch {
      // Ignore storage access issues
    }
    document.documentElement.setAttribute("data-theme", "lava");
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-beast-mode",
      theme === "apex" && beastMode ? "on" : "off"
    );
  }, [theme, beastMode]);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState((prev) => {
      if (prev !== next) {
        setThemeTransitionKey((k) => k + 1);
      }
      return next;
    });
    document.documentElement.setAttribute("data-theme", next);
    if (next !== "apex") {
      setBeastMode(false);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "lava" ? "apex" : "lava");
  }, [theme, setTheme]);

  const toggleBeastMode = useCallback(() => {
    setBeastMode((prev) => {
      const next = !prev;
      if (next) {
        setBeastBurstKey((k) => k + 1);
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        meta: THEMES[theme],
        beastMode: theme === "apex" && beastMode,
        beastBurstKey,
        themeTransitionKey,
        setTheme,
        toggleTheme,
        toggleBeastMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
