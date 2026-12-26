"use client";

import React, { useEffect, useRef } from "react";

interface MiniMonster {
  baseX: number; // normalized 0..1
  dir: number;
  speed: number;
  scale: number;
  phase: number;
  color: string;
  eyeColor: string;
  kind: "hopper" | "crawler" | "imp";
  hopHeight: number;
  // dynamic wipe state
  vx: number;
  vy: number;
  wipedAt: number | null;
  rot: number;
  vrot: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
  width: number;
}

const CYCLE_SEC = 10.8;
const THUD_TIME = 5.65;
const WIPE_START = 6.75;
const WIPE_END = 8.35;

function createMiniMonsters(): MiniMonster[] {
  return [
    { baseX: 0.14, dir: 1, speed: 0.048, scale: 0.85, phase: 0.2, color: "#1c0b07", eyeColor: "#84ff00", kind: "imp", hopHeight: 22, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.26, dir: -1, speed: 0.055, scale: 1.0, phase: 1.1, color: "#210d08", eyeColor: "#ff6a00", kind: "hopper", hopHeight: 34, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.37, dir: 1, speed: 0.042, scale: 0.78, phase: 2.3, color: "#180c08", eyeColor: "#84ff00", kind: "crawler", hopHeight: 10, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.49, dir: 1, speed: 0.06, scale: 0.94, phase: 0.8, color: "#240e07", eyeColor: "#ff9900", kind: "imp", hopHeight: 26, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.59, dir: -1, speed: 0.052, scale: 1.05, phase: 3.2, color: "#1a0d08", eyeColor: "#84ff00", kind: "hopper", hopHeight: 36, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.69, dir: -1, speed: 0.045, scale: 0.82, phase: 1.7, color: "#230c08", eyeColor: "#ff4d00", kind: "crawler", hopHeight: 12, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.79, dir: 1, speed: 0.05, scale: 0.92, phase: 4.1, color: "#1e0c07", eyeColor: "#84ff00", kind: "imp", hopHeight: 25, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
    { baseX: 0.89, dir: -1, speed: 0.058, scale: 0.88, phase: 2.9, color: "#220e07", eyeColor: "#ff7a00", kind: "hopper", hopHeight: 30, vx: 0, vy: 0, wipedAt: null, rot: 0, vrot: 0 },
  ];
}

function drawMiniMonster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  m: MiniMonster,
  t: number,
  scared: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(m.rot);
  const s = m.scale;
  ctx.scale(m.dir >= 0 ? s : -s, s);

  // Subtle molten shadow under feet
  if (!m.wipedAt) {
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 16, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Body silhouette
  ctx.fillStyle = m.color;
  ctx.strokeStyle = m.eyeColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (m.kind === "crawler") {
    ctx.ellipse(0, -10, 18, 10, 0, 0, Math.PI * 2);
  } else if (m.kind === "hopper") {
    ctx.roundRect(-14, -28, 28, 24, 11);
  } else {
    ctx.moveTo(-13, 0);
    ctx.lineTo(-15, -18);
    ctx.lineTo(-8, -32); // left horn
    ctx.lineTo(-3, -22);
    ctx.lineTo(3, -22);
    ctx.lineTo(9, -33); // right horn
    ctx.lineTo(15, -18);
    ctx.lineTo(13, 0);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();

  // Tiny animated arms waving / clawing
  const wave = scared ? -1.4 : Math.sin(t * 9 + m.phase) * 0.6;
  ctx.strokeStyle = m.eyeColor;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-12, -13);
  ctx.lineTo(-22, -18 + wave * 8);
  ctx.moveTo(12, -13);
  ctx.lineTo(22, -18 - wave * 8);
  ctx.stroke();

  // Glowing monster eyes
  ctx.fillStyle = m.eyeColor;
  ctx.shadowColor = m.eyeColor;
  ctx.shadowBlur = 10;
  const eyeR = scared ? 4.2 : 2.8;
  ctx.beginPath();
  ctx.arc(-5, m.kind === "crawler" ? -12 : -17, eyeR, 0, Math.PI * 2);
  ctx.arc(5, m.kind === "crawler" ? -12 : -17, eyeR, 0, Math.PI * 2);
  ctx.fill();

  // Jagged mouth
  ctx.shadowBlur = 0;
  ctx.strokeStyle = m.eyeColor;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  if (scared) {
    ctx.arc(0, m.kind === "crawler" ? -6 : -8, 4.5, 0, Math.PI * 2);
  } else {
    ctx.moveTo(-6, m.kind === "crawler" ? -6 : -9);
    ctx.lineTo(-2, m.kind === "crawler" ? -4 : -7);
    ctx.lineTo(2, m.kind === "crawler" ? -6 : -9);
    ctx.lineTo(6, m.kind === "crawler" ? -4 : -7);
  }
  ctx.stroke();

  ctx.restore();
}

function drawBigMonster(
  ctx: CanvasRenderingContext2D,
  cx: number,
  groundY: number,
  dropProgress: number, // 0..1 landing
  roarAmount: number,
  sweepProgress: number, // -1 (not sweeping), 0..1 sweeping across slate
  alpha: number,
  w: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const dropOffset = (1 - dropProgress) * -280;
  const squash = dropProgress >= 1 ? 1 : 0.94 + dropProgress * 0.06;
  const scale = Math.min(1.22, Math.max(0.75, w / 1150));

  ctx.translate(cx, groundY + dropOffset);
  ctx.scale(scale * (2 - squash), scale * squash);

  // Outer volcanic aura
  const aura = ctx.createRadialGradient(0, -140, 20, 0, -140, 220);
  aura.addColorStop(0, "rgba(255, 77, 0, 0.38)");
  aura.addColorStop(0.55, "rgba(132, 255, 0, 0.14)");
  aura.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, -140, 220, 0, Math.PI * 2);
  ctx.fill();

  // Giant Titan Torso & Shoulders
  ctx.fillStyle = "#100604";
  ctx.strokeStyle = "#ff4d00";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-105, 0);
  ctx.lineTo(-118, -110);
  ctx.quadraticCurveTo(-155, -170, -115, -225); // huge left shoulder
  ctx.lineTo(-65, -245);
  ctx.lineTo(-42, -295); // left horn base
  ctx.lineTo(-78, -345); // colossal left horn
  ctx.lineTo(-22, -278);
  ctx.lineTo(22, -278);
  ctx.lineTo(78, -345); // colossal right horn
  ctx.lineTo(42, -295);
  ctx.lineTo(65, -245);
  ctx.lineTo(115, -225); // huge right shoulder
  ctx.quadraticCurveTo(155, -170, 118, -110);
  ctx.lineTo(105, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Molten lava veins cracking through chest
  ctx.strokeStyle = "#ff6a00";
  ctx.lineWidth = 3.2;
  ctx.shadowColor = "#ff4d00";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(0, -195);
  ctx.lineTo(-26, -150);
  ctx.lineTo(-8, -108);
  ctx.lineTo(-42, -55);
  ctx.moveTo(0, -195);
  ctx.lineTo(30, -145);
  ctx.lineTo(12, -98);
  ctx.lineTo(48, -50);
  ctx.moveTo(-26, -150);
  ctx.lineTo(30, -145);
  ctx.stroke();

  // Blazing acid-lime monster eyes
  ctx.fillStyle = "#84ff00";
  ctx.shadowColor = "#84ff00";
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.moveTo(-42, -248);
  ctx.lineTo(-10, -236);
  ctx.lineTo(-34, -228);
  ctx.closePath();
  ctx.moveTo(42, -248);
  ctx.lineTo(10, -236);
  ctx.lineTo(34, -228);
  ctx.closePath();
  ctx.fill();

  // Roaring Jagged Jaw
  ctx.fillStyle = roarAmount > 0.1 ? "#ff4d00" : "#ff6a00";
  ctx.shadowColor = "#ff4d00";
  ctx.shadowBlur = 18 + roarAmount * 20;
  const mouthH = 12 + roarAmount * 26;
  ctx.beginPath();
  ctx.roundRect(-34, -214, 68, mouthH, 6);
  ctx.fill();

  // Giant Clawed Sweep Arm (when wiping the slate)
  if (sweepProgress >= 0 && sweepProgress <= 1) {
    const clawX = -w * 0.72 + sweepProgress * w * 1.48;
    ctx.save();
    ctx.shadowColor = "#84ff00";
    ctx.shadowBlur = 32;
    const slashGrad = ctx.createLinearGradient(clawX - 180, -110, clawX + 30, -50);
    slashGrad.addColorStop(0, "rgba(255, 77, 0, 0)");
    slashGrad.addColorStop(0.55, "rgba(255, 90, 0, 0.85)");
    slashGrad.addColorStop(1, "rgba(132, 255, 0, 0.95)");

    ctx.strokeStyle = slashGrad;
    for (let c = -1; c <= 1; c++) {
      ctx.lineWidth = 10 - Math.abs(c) * 2;
      ctx.beginPath();
      ctx.moveTo(clawX - 210, -70 + c * 28);
      ctx.quadraticCurveTo(clawX - 75, -135 + c * 24, clawX + 20, -45 + c * 28);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

export default function LavaMonsterStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let startTs = performance.now();
    let prevCycle = -1;
    let didThud = false;
    let lastEmit = 0;

    let monsters = createMiniMonsters();
    let particles: Particle[] = [];
    let shockwaves: Shockwave[] = [];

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
    };

    const spawnBurst = (x: number, y: number, count: number, colorA: string, colorB: string, speed = 220) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = speed * (0.35 + Math.random() * 0.9);
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 60,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.65,
          size: 2 + Math.random() * 4.2,
          color: i % 2 === 0 ? colorA : colorB,
        });
      }
    };

    const renderFrame = (now: number) => {
      const elapsed = (now - startTs) / 1000;
      const cycleNum = Math.floor(elapsed / CYCLE_SEC);
      const t = elapsed % CYCLE_SEC;
      const dt = 1 / 60;

      if (cycleNum !== prevCycle) {
        prevCycle = cycleNum;
        didThud = false;
        monsters = createMiniMonsters();
        shockwaves = [];
      }

      const groundY = height - 22;
      const titanX = width * 0.34;

      // Micro screen-shake right after the heavy THUD
      let shakeX = 0;
      let shakeY = 0;
      if (t >= THUD_TIME && t < THUD_TIME + 0.55) {
        const decay = 1 - (t - THUD_TIME) / 0.55;
        shakeX = (Math.random() - 0.5) * 14 * decay;
        shakeY = (Math.random() - 0.5) * 10 * decay;
      }

      // Trigger THUD explosion once per loop
      if (!didThud && t >= THUD_TIME) {
        didThud = true;
        shockwaves.push({
          x: titanX,
          y: groundY - 8,
          r: 18,
          maxR: width * 0.72,
          alpha: 0.95,
          color: "#ff4d00",
          width: 7,
        });
        shockwaves.push({
          x: titanX,
          y: groundY - 8,
          r: 10,
          maxR: width * 0.52,
          alpha: 0.9,
          color: "#84ff00",
          width: 4,
        });
        spawnBurst(titanX, groundY - 12, 34, "#ff6a00", "#84ff00", 340);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(shakeX, shakeY);

      // Glowing volcanic slate horizon line
      const floorGrad = ctx.createLinearGradient(0, groundY - 40, 0, height);
      floorGrad.addColorStop(0, "rgba(255, 77, 0, 0)");
      floorGrad.addColorStop(0.65, "rgba(255, 77, 0, 0.2)");
      floorGrad.addColorStop(1, "rgba(132, 255, 0, 0.22)");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, groundY - 40, width, 62);

      // Glowing molten slate crack line
      ctx.strokeStyle = t >= THUD_TIME && t < WIPE_END + 0.5 ? "#84ff00" : "#ff4d00";
      ctx.lineWidth = t >= THUD_TIME && t < THUD_TIME + 0.7 ? 3.5 : 1.6;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Ambient mini-monster spark mischief in Act 1
      if (t < THUD_TIME && now - lastEmit > 320) {
        lastEmit = now;
        const pick = monsters[Math.floor(Math.random() * monsters.length)];
        const px = ((pick.baseX + Math.sin(t * pick.speed * 10 + pick.phase) * 0.08 + 1) % 1) * width;
        spawnBurst(px, groundY - 22, 4, pick.eyeColor, "#ff9900", 95);
      }

      // Compute Big Monster entrance, roar, sweep, and exit fade
      const dropStart = THUD_TIME - 0.34;
      let titanAlpha = 0;
      let dropProgress = 0;
      let roarAmount = 0;
      let sweepProgress = -1;

      if (t >= dropStart && t < CYCLE_SEC - 0.35) {
        dropProgress = Math.min(1, (t - dropStart) / 0.34);
        // ease-in slam
        dropProgress = dropProgress * dropProgress;
        if (t < WIPE_END + 0.5) {
          titanAlpha = 0.86;
        } else {
          titanAlpha = 0.86 * Math.max(0, 1 - (t - (WIPE_END + 0.5)) / 1.45);
        }
        if (t >= THUD_TIME && t < WIPE_END) {
          roarAmount = 0.55 + Math.sin(t * 20) * 0.45;
        }
        if (t >= WIPE_START && t <= WIPE_END) {
          sweepProgress = (t - WIPE_START) / (WIPE_END - WIPE_START);
        }
      }

      drawBigMonster(ctx, titanX, groundY, dropProgress, roarAmount, sweepProgress, titanAlpha, width);

      // Update & draw shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += 16;
        sw.alpha = Math.max(0, 1 - sw.r / sw.maxR);
        ctx.save();
        ctx.globalAlpha = sw.alpha * 0.85;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = sw.width * sw.alpha + 1;
        ctx.shadowColor = sw.color;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.ellipse(sw.x, sw.y, sw.r, sw.r * 0.16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (sw.alpha <= 0.02) shockwaves.splice(i, 1);
      }

      // Compute wipe beam X if sweeping
      const wipeX =
        sweepProgress >= 0 && sweepProgress <= 1
          ? -width * 0.1 + sweepProgress * width * 1.25
          : -9999;

      // Update & draw Small Monsters
      const scared = t >= dropStart && t < WIPE_END;
      const enterFade = t < 0.7 ? t / 0.7 : 1;

      monsters.forEach((m) => {
        const patrolX =
          ((m.baseX + Math.sin(t * m.speed * 10 + m.phase) * 0.095 + 1) % 1) * width;
        const hop = scared
          ? Math.abs(Math.sin(t * 14 + m.phase)) * 22
          : Math.abs(Math.sin(t * (m.kind === "hopper" ? 7.5 : 5) + m.phase)) * m.hopHeight;

        if (m.wipedAt === null && sweepProgress >= 0 && patrolX <= wipeX) {
          m.wipedAt = t;
          m.vx = 520 + Math.random() * 340;
          m.vy = -(220 + Math.random() * 260);
          m.vrot = 9 + Math.random() * 8;
          spawnBurst(patrolX, groundY - 22, 12, m.eyeColor, "#ff4d00", 240);
        }

        let drawX = patrolX;
        let drawY = groundY - hop;
        let alpha = 0.85 * enterFade;

        if (m.wipedAt !== null) {
          const wt = t - m.wipedAt;
          drawX = patrolX + m.vx * wt;
          drawY = groundY - hop + m.vy * wt + 420 * wt * wt;
          m.rot = m.vrot * wt;
          alpha = Math.max(0, 1 - wt * 1.35);
        }

        if (alpha > 0.02 && drawX < width + 80) {
          ctx.save();
          ctx.globalAlpha = alpha;
          drawMiniMonster(ctx, drawX, drawY, m, t, scared);
          ctx.restore();
        }
      });

      // Glowing particles / sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        const a = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = a * 0.9;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (p.life >= p.maxLife) particles.splice(i, 1);
      }

      ctx.restore();

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    renderFrame(performance.now());

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
}
