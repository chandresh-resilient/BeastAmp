"use client";

import React, { useEffect, useRef } from "react";

interface LightningBolt {
  segments: { x1: number; y1: number; x2: number; y2: number; w: number }[];
  life: number;
  maxLife: number;
  color: string;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface LightningStageProps {
  beastMode?: boolean;
  showFallbackTitans?: boolean;
}

function buildBolt(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  color: string,
  depth = 0
): LightningBolt["segments"] {
  const segs: LightningBolt["segments"] = [];
  const steps = depth === 0 ? 14 : 6;
  let px = startX;
  let py = startY;
  const dx = (endX - startX) / steps;
  const dy = (endY - startY) / steps;

  for (let i = 1; i <= steps; i++) {
    const jitter = depth === 0 ? (i === steps ? 0 : 42) : 22;
    const nx = startX + dx * i + (Math.random() - 0.5) * jitter;
    const ny = startY + dy * i + (Math.random() - 0.5) * (jitter * 0.25);
    segs.push({
      x1: px,
      y1: py,
      x2: nx,
      y2: ny,
      w: depth === 0 ? Math.max(1.8, 4.6 - (i / steps) * 2.2) : 1.4,
    });

    // Random branching forks
    if (depth === 0 && i > 2 && i < steps - 2 && Math.random() < 0.32) {
      const fx = nx + (Math.random() < 0.5 ? -1 : 1) * (60 + Math.random() * 90);
      const fy = ny + 80 + Math.random() * 95;
      segs.push(...buildBolt(nx, ny, fx, fy, color, 1));
    }

    px = nx;
    py = ny;
  }

  return segs;
}

function drawTitanClashSilhouette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  flash: number,
  beastMode: boolean,
  time: number
) {
  const scale = Math.min(1.25, Math.max(0.7, w / 1180));
  const groundY = h;
  const pulse = 0.72 + Math.sin(time * 5.2) * 0.28;
  const breath = Math.sin(time * 2.2) * 5;

  const spineColor = beastMode ? "#ff5500" : "#38bdf8";
  const rimColor = beastMode ? "#facc15" : "#38bdf8";

  ctx.save();
  // Distant misty jungle canopy silhouettes
  ctx.fillStyle = "rgba(4, 14, 10, 0.75)";
  for (let i = 0; i < 9; i++) {
    const tx = (w / 8) * i;
    const th = h * (0.28 + ((i * 37) % 10) * 0.025);
    ctx.beginPath();
    ctx.moveTo(tx - 45, groundY);
    ctx.lineTo(tx - 16, groundY - th);
    ctx.lineTo(tx + 18, groundY - th);
    ctx.lineTo(tx + 48, groundY);
    ctx.closePath();
    ctx.fill();
  }

  // Clash energy core between Gorilla & Godzilla
  const cx = w * 0.69;
  const cy = groundY - 210 * scale;
  const core = ctx.createRadialGradient(cx, cy, 10, cx, cy, 240 * scale);
  core.addColorStop(
    0,
    beastMode
      ? `rgba(250, 204, 21, ${0.32 + flash * 0.35})`
      : `rgba(56, 189, 248, ${0.28 + flash * 0.38})`
  );
  core.addColorStop(0.55, beastMode ? "rgba(239, 68, 68, 0.14)" : "rgba(16, 185, 129, 0.14)");
  core.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(cx, cy, 240 * scale, 0, Math.PI * 2);
  ctx.fill();

  // LEFT TITAN: Colossal Silverback Gorilla charging & swinging
  ctx.save();
  ctx.translate(w * 0.56, groundY + breath * 0.6);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#060c09";
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 2 + flash * 2;
  ctx.shadowColor = rimColor;
  ctx.shadowBlur = 14 + flash * 18;
  ctx.beginPath();
  ctx.moveTo(-110, 0);
  ctx.lineTo(-92, -135);
  ctx.quadraticCurveTo(-118, -220, -68, -290); // massive hunched back
  ctx.lineTo(-32, -315); // neck crest
  ctx.lineTo(14, -332); // skull dome
  ctx.lineTo(42, -305); // roaring brow
  ctx.lineTo(54, -278); // roaring jaw
  ctx.lineTo(28, -264);
  ctx.lineTo(118, -246); // huge right punching fist reaching into clash
  ctx.lineTo(132, -212);
  ctx.lineTo(70, -195);
  ctx.lineTo(62, -110);
  ctx.lineTo(84, 0);
  ctx.lineTo(22, 0);
  ctx.lineTo(8, -90);
  ctx.lineTo(-34, -85);
  ctx.lineTo(-48, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing gorilla eye
  ctx.fillStyle = beastMode ? "#facc15" : "#fbbf24";
  ctx.shadowColor = ctx.fillStyle;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(24, -304, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // RIGHT TITAN: Towering Godzilla-inspired Reptilian Atomic Monster
  ctx.save();
  ctx.translate(w * 0.84, groundY - breath * 0.4);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#050b0e";
  ctx.strokeStyle = spineColor;
  ctx.lineWidth = 2 + flash * 2;
  ctx.shadowColor = spineColor;
  ctx.shadowBlur = 16 + flash * 20;
  ctx.beginPath();
  ctx.moveTo(155, 0); // thick tail sweeping right
  ctx.quadraticCurveTo(96, -55, 76, -155);
  // Jagged dorsal spines along back
  ctx.lineTo(106, -182);
  ctx.lineTo(68, -206);
  ctx.lineTo(104, -238);
  ctx.lineTo(58, -262);
  ctx.lineTo(94, -296);
  ctx.lineTo(44, -318);
  ctx.lineTo(62, -356);
  ctx.lineTo(22, -365);
  ctx.lineTo(-10, -405); // roaring head top
  ctx.lineTo(-56, -392); // upper snout
  ctx.lineTo(-34, -370); // gaping jaw
  ctx.lineTo(-68, -356); // lower jaw
  ctx.lineTo(-18, -328);
  ctx.lineTo(-98, -275); // lunging claw
  ctx.lineTo(-78, -242);
  ctx.lineTo(-22, -232);
  ctx.lineTo(-48, -110);
  ctx.lineTo(-72, 0);
  ctx.lineTo(-10, 0);
  ctx.lineTo(14, -95);
  ctx.lineTo(52, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing atomic dorsal spine cores
  ctx.fillStyle = spineColor;
  ctx.shadowColor = spineColor;
  ctx.shadowBlur = 24 * pulse + flash * 22;
  const spines = [
    [76, -184],
    [70, -238],
    [60, -294],
    [40, -346],
  ];
  spines.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(sx - 6, sy + 12);
    ctx.lineTo(sx + 20, sy);
    ctx.lineTo(sx - 2, sy - 14);
    ctx.closePath();
    ctx.fill();
  });

  // Glowing atomic eyes & throat glow
  ctx.fillStyle = beastMode ? "#fde047" : "#e0f2fe";
  ctx.beginPath();
  ctx.arc(-26, -384, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = spineColor;
  ctx.beginPath();
  ctx.ellipse(-44, -370, 14, 7, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

export default function LightningStage({
  beastMode = false,
  showFallbackTitans = false,
}: LightningStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beastRef = useRef(beastMode);
  beastRef.current = beastMode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let nextStrikeAt = performance.now() + 700;
    let flashAlpha = 0;
    const bolts: LightningBolt[] = [];
    let rain: RainDrop[] = [];

    const initRain = () => {
      rain = Array.from({ length: 78 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        len: 14 + Math.random() * 20,
        speed: 420 + Math.random() * 340,
        alpha: 0.14 + Math.random() * 0.25,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : { width: window.innerWidth, height: 640 };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(360, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initRain();
    };

    const spawnStrike = (isBeast: boolean) => {
      const startX = width * (0.14 + Math.random() * 0.52);
      const endX = startX + (Math.random() - 0.5) * 180;
      const endY = height * (0.62 + Math.random() * 0.34);
      const color = isBeast
        ? Math.random() < 0.55
          ? "#facc15"
          : "#ff4d00"
        : Math.random() < 0.72
          ? "#7dd3fc"
          : "#e0f2fe";

      bolts.push({
        segments: buildBolt(startX, -10, endX, endY, color),
        life: 0,
        maxLife: 0.28 + Math.random() * 0.18,
        color,
      });
      flashAlpha = isBeast ? 0.32 : 0.22;

      // Sync audio thunder/crack directly to the exact visual lightning strike
      window.dispatchEvent(
        new CustomEvent("beastamp:lightning", { detail: { beastMode: isBeast } })
      );
    };

    const renderFrame = (now: number) => {
      const isBeast = beastRef.current;
      const dt = 1 / 60;
      const t = now / 1000;

      if (!prefersReduced && now >= nextStrikeAt) {
        spawnStrike(isBeast);
        if (Math.random() < (isBeast ? 0.6 : 0.32)) {
          spawnStrike(isBeast);
        }
        nextStrikeAt =
          now +
          (isBeast
            ? 850 + Math.random() * 950
            : 1850 + Math.random() * 1900);
      }

      ctx.clearRect(0, 0, width, height);

      // Storm sky illumination flash
      if (flashAlpha > 0.005) {
        const fg = ctx.createRadialGradient(width * 0.7, height * 0.22, 20, width * 0.7, height * 0.22, width * 0.75);
        fg.addColorStop(0, isBeast ? `rgba(250,204,21,${flashAlpha})` : `rgba(125,211,252,${flashAlpha})`);
        fg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.86;
      }

      // Optional fallback Gorilla vs Godzilla silhouette clash (when no photoreal backdrop loaded)
      if (showFallbackTitans) {
        drawTitanClashSilhouette(ctx, width, height, flashAlpha, isBeast, t);
      }

      // Slanted Jungle Storm Rain
      ctx.strokeStyle = isBeast ? "rgba(254, 240, 138, 0.28)" : "rgba(186, 230, 253, 0.26)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (const d of rain) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.24, d.y + d.len);
        if (!prefersReduced) {
          d.y += d.speed * dt * (isBeast ? 1.25 : 1);
          d.x -= d.speed * dt * 0.2;
          if (d.y > height + 20 || d.x < -20) {
            d.y = -20;
            d.x = Math.random() * (width + 120);
          }
        }
      }
      ctx.stroke();

      // Jagged Forked Lightning Bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life += dt;
        const a = Math.max(0, 1 - b.life / b.maxLife);
        ctx.save();
        ctx.lineCap = "round";
        ctx.globalAlpha = a;
        ctx.strokeStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 24;
        for (const s of b.segments) {
          ctx.lineWidth = s.w;
          ctx.beginPath();
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
          ctx.stroke();
        }
        // Bright white lightning core
        ctx.strokeStyle = "#ffffff";
        ctx.shadowBlur = 8;
        for (const s of b.segments) {
          if (s.w >= 1.8) {
            ctx.lineWidth = s.w * 0.42;
            ctx.beginPath();
            ctx.moveTo(s.x1, s.y1);
            ctx.lineTo(s.x2, s.y2);
            ctx.stroke();
          }
        }
        ctx.restore();
        if (b.life >= b.maxLife) bolts.splice(i, 1);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (prefersReduced) {
      renderFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [showFallbackTitans]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
}
