"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useTheme } from "./ThemeProvider";

/**
 * Plays real recorded MP3 sound effects strictly while the top hero section
 * (`#hero-top`) is visible in the viewport:
 *   - Gorilla × Godzilla (`apex`): real jungle rain/thunder loop + real
 *     thunderclap synced directly to LightningStage strikes.
 *   - Lava × Monster (`lava`): fierce raised double-layered real LION ROAR
 *     (main fierce roar + deep sub-bass monster layer) boosted through a
 *     Web Audio bass-shelf + compressor chain for maximum punch with zero crying/howl.
 */
export default function HeroAudio() {
  const { theme, beastMode } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [inHero, setInHero] = useState(true);

  const rainRef = useRef<HTMLAudioElement | null>(null);
  const thunderRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const roarBufferRef = useRef<AudioBuffer | null>(null);
  const lastThunderAtRef = useRef(0);
  const lastRoarAtRef = useRef(0);

  const stopAll = () => {
    for (const ref of [rainRef, thunderRef]) {
      const el = ref.current;
      if (!el) continue;
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
  };

  // Pre-create reusable HTML5 audio elements for thunder/rain (untouched)
  useEffect(() => {
    const rain = new Audio("/audio/jungle-rain-thunder.mp3");
    rain.loop = true;
    rain.preload = "auto";
    rain.volume = 0.38;

    const thunder = new Audio("/audio/thunderclap.mp3");
    thunder.preload = "auto";
    thunder.volume = 0.85;

    rainRef.current = rain;
    thunderRef.current = thunder;

    return () => {
      stopAll();
      rainRef.current = null;
      thunderRef.current = null;
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Track visibility of the top hero section ONLY
  useEffect(() => {
    const heroEl = document.getElementById("hero-top");
    if (!heroEl || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        setInHero(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    obs.observe(heroEl);
    return () => obs.disconnect();
  }, []);

  // Play / pause based on toggle, visibility, theme, and Beast Mode
  useEffect(() => {
    const active = enabled && inHero;
    if (!active) {
      stopAll();
      return;
    }

    const ensureRoarCtxAndBuffer = async (): Promise<{
      ctx: AudioContext;
      buffer: AudioBuffer;
    } | null> => {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        await ctx.resume().catch(() => {});
      }

      if (!roarBufferRef.current) {
        const res = await fetch("/audio/monster-roar.mp3");
        const arr = await res.arrayBuffer();
        roarBufferRef.current = await ctx.decodeAudioData(arr);
      }

      return { ctx, buffer: roarBufferRef.current };
    };

    const playRaisedLionMonsterRoar = (force = false) => {
      const nowMs = Date.now();
      if (!force && nowMs - lastRoarAtRef.current < 5500) return;
      lastRoarAtRef.current = nowMs;

      void ensureRoarCtxAndBuffer()
        .then((bundle) => {
          if (!bundle) return;
          const { ctx, buffer } = bundle;
          const now = ctx.currentTime;

          // Clean, single, punchy EQ + limiter chain (zero doubled layers, zero echo clash)
          const bassBoost = ctx.createBiquadFilter();
          bassBoost.type = "lowshelf";
          bassBoost.frequency.value = 140;
          bassBoost.gain.value = 7.5;

          const presence = ctx.createBiquadFilter();
          presence.type = "peaking";
          presence.frequency.value = 1000;
          presence.Q.value = 1.1;
          presence.gain.value = 4.5;

          const compressor = ctx.createDynamicsCompressor();
          compressor.threshold.value = -14;
          compressor.knee.value = 16;
          compressor.ratio.value = 5;
          compressor.attack.value = 0.004;
          compressor.release.value = 0.16;

          const master = ctx.createGain();
          master.gain.value = 1.35;

          // Single clean energetic lion/monster roar
          const roar = ctx.createBufferSource();
          roar.buffer = buffer;
          roar.playbackRate.value = 1.0;

          roar.connect(bassBoost);
          bassBoost.connect(presence);
          presence.connect(compressor);
          compressor.connect(master);
          master.connect(ctx.destination);
          roar.start(now);
        })
        .catch(() => {});
    };

    const playThunder = (force = false) => {
      const now = Date.now();
      const cooldown = beastMode ? 2200 : 3200;
      if (!force && now - lastThunderAtRef.current < cooldown) return;
      lastThunderAtRef.current = now;

      const el = thunderRef.current;
      if (!el) return;
      try {
        el.currentTime = 0;
        el.volume = beastMode ? 0.95 : 0.78;
        void el.play().catch(() => {});
      } catch {
        // Ignore playback errors
      }
    };

    if (theme === "apex") {
      const rain = rainRef.current;
      if (rain) {
        rain.volume = beastMode ? 0.52 : 0.36;
        void rain.play().catch(() => {});
      }
      playThunder(true);

      const onLightning = () => playThunder(false);
      window.addEventListener("beastamp:lightning", onLightning);

      return () => {
        window.removeEventListener("beastamp:lightning", onLightning);
        rainRef.current?.pause();
      };
    }

    // Lava × Monster theme: stop rain/thunder cleanly and unleash fierce lion-monster roar
    rainRef.current?.pause();
    thunderRef.current?.pause();

    playRaisedLionMonsterRoar(true);

    const onMonsterStomp = () => playRaisedLionMonsterRoar(false);
    window.addEventListener("beastamp:monster-roar", onMonsterStomp);
    const loopTimer = window.setInterval(() => playRaisedLionMonsterRoar(false), 6200);

    return () => {
      window.removeEventListener("beastamp:monster-roar", onMonsterStomp);
      window.clearInterval(loopTimer);
    };
  }, [enabled, inHero, theme, beastMode]);

  return (
    <button
      type="button"
      onClick={() => setEnabled((prev) => !prev)}
      aria-pressed={enabled}
      title={
        enabled
          ? "Mute hero audio"
          : `Play ${
              theme === "lava"
                ? "raised roaring Monster / Lion audio"
                : "synced Lightning & Thunder audio"
            } (top section only)`
      }
      className="absolute top-4 right-4 sm:top-5 sm:right-6 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border text-white transition-all hover:scale-105 cursor-pointer"
      style={{
        backgroundColor: enabled
          ? "color-mix(in srgb, var(--accent-primary) 28%, rgba(5,8,10,0.82))"
          : "rgba(5, 8, 10, 0.7)",
        borderColor: enabled ? "var(--border-accent)" : "rgba(255,255,255,0.22)",
        boxShadow: enabled ? "0 0 18px var(--accent-glow)" : undefined,
      }}
    >
      {enabled ? (
        <>
          <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--accent-secondary)" }} />
          <span>{theme === "lava" ? "Monster Roar" : "Thunder Sync"}</span>
          <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
            <span className="w-[2px] h-full rounded-full animate-pulse" style={{ backgroundColor: "var(--accent-secondary)" }} />
            <span className="w-[2px] h-2 rounded-full animate-pulse [animation-delay:150ms]" style={{ backgroundColor: "var(--accent-primary)" }} />
            <span className="w-[2px] h-3 rounded-full animate-pulse [animation-delay:300ms]" style={{ backgroundColor: "var(--accent-secondary)" }} />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 shrink-0 text-slate-300" />
          <span className="text-slate-200">Sound Off</span>
        </>
      )}
    </button>
  );
}
