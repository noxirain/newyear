"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

interface FireworksIntroProps {
  onComplete: () => void;
  onSkip: () => void;
  onLaunch?: () => void;
  onBurst?: () => void;
  soundOn?: boolean;
  onToggleSound?: () => void;
  reducedMotion?: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  scale: number;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
  trail: { x: number; y: number }[];
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
}

interface Building {
  x: number;
  w: number;
  h: number;
  windows: { rx: number; ry: number; lit: boolean; warm: boolean }[];
}

interface Flash {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: string;
}

const PALETTE = ["#f6e4bc", "#e7c98d", "#c5a16b", "#f6efdf", "#d8b279"];

function buildSkyline(): Building[] {
  const buildings: Building[] = [];
  let cursor = -0.02;
  let idx = 0;
  while (cursor < 1.04) {
    const w = 0.036 + ((idx * 19) % 5) * 0.011;
    const h = 0.08 + ((idx * 31) % 7) * 0.024;
    const cols = Math.max(2, Math.floor(w * 95));
    const rows = Math.max(3, Math.floor(h * 58));
    const windows: Building["windows"] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = (idx * 73 + r * 37 + c * 17) % 11;
        if (hash < 4) {
          windows.push({
            rx: (c + 0.5) / cols,
            ry: (r + 0.5) / rows,
            lit: true,
            warm: hash !== 2,
          });
        }
      }
    }
    buildings.push({ x: cursor, w, h, windows });
    cursor += w + ((idx % 3 === 0) ? 0.004 : -0.002);
    idx++;
  }
  return buildings;
}

export function FireworksIntro({
  onComplete,
  onSkip,
  onLaunch,
  onBurst,
  soundOn = false,
  onToggleSound,
  reducedMotion = false,
}: FireworksIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const totalDuration = reducedMotion ? 1800 : 7600;
    const endTimer = window.setTimeout(onComplete, totalDuration);

    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) {
      return () => window.clearTimeout(endTimer);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return () => window.clearTimeout(endTimer);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sizeCanvas = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);

    const stars: Star[] = Array.from({ length: 120 }, (_, i) => ({
      x: ((i * 97.3) % 100) / 100,
      y: ((i * 53.7) % 78) / 100,
      r: 0.6 + (i % 3) * 0.48,
      phase: i * 0.72,
    }));

    const skyline = buildSkyline();
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const flashes: Flash[] = [];
    let skyGlow = 0;

    const launchRocket = (normX?: number, scale = 1) => {
      const startX = (normX ?? 0.16 + Math.random() * 0.68) * width;
      const targetY = (0.14 + Math.random() * 0.28) * height;
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      rockets.push({
        x: startX,
        y: height * 0.94,
        vx: (Math.random() - 0.5) * 1.15,
        vy: -(7.8 + Math.random() * 2.6),
        targetY,
        color,
        scale,
        trail: [],
      });
      onLaunch?.();
    };

    const explode = (x: number, y: number, color: string, scale = 1) => {
      const isSmallScreen = width < 640;
      const baseCount = isSmallScreen ? 46 : 74;
      const count = Math.floor((baseCount + Math.random() * 24) * scale);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (1.1 + Math.random() * 4.5) * scale;
        const life = 62 + Math.floor(Math.random() * 44);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          color: Math.random() > 0.28 ? color : "#f6efdf",
          size: (1.15 + Math.random() * 1.7) * Math.min(1.1, scale + 0.1),
          gravity: 0.04 + Math.random() * 0.022,
          trail: [],
        });
      }

      // Delicate inner shimmer ring
      const innerCount = Math.floor(count * 0.28);
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount;
        const speed = (0.7 + Math.random() * 1.2) * scale;
        const life = 48 + Math.floor(Math.random() * 24);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          color: "#f6e4bc",
          size: 1.0,
          gravity: 0.025,
          trail: [],
        });
      }

      flashes.push({
        x,
        y,
        r: (isSmallScreen ? 150 : 250) * scale,
        alpha: 0.3,
        color,
      });
      skyGlow = Math.min(0.28, skyGlow + 0.14 * scale);
      onBurst?.();
    };

    // Scene 1 (0–1.5s) peaceful midnight sky, Scene 2 choreographed bursts
    const launchPlan = [
      { t: 1200, x: 0.26, s: 0.9 },
      { t: 1850, x: 0.74, s: 0.85 },
      { t: 2650, x: 0.5, s: 1.15 },
      { t: 3500, x: 0.2, s: 0.82 },
      { t: 3820, x: 0.8, s: 0.95 },
      { t: 4750, x: 0.42, s: 1.05 },
      { t: 5100, x: 0.6, s: 0.95 },
      { t: 5800, x: 0.5, s: 1.2 },
    ];
    const timers = launchPlan.map(({ t, x, s }) =>
      window.setTimeout(() => launchRocket(x, s), t)
    );

    let rafId = 0;
    let tick = 0;

    const frame = () => {
      tick++;
      skyGlow *= 0.945;

      // Soft atmospheric trail fade over deep midnight emerald
      ctx.fillStyle = "rgba(4, 15, 13, 0.24)";
      ctx.fillRect(0, 0, width, height);

      // Subtle warm horizon mist illuminated by bursts
      const horizonGrad = ctx.createLinearGradient(0, height * 0.58, 0, height);
      horizonGrad.addColorStop(0, "rgba(18, 59, 48, 0)");
      horizonGrad.addColorStop(
        0.72,
        `rgba(84, 45, 54, ${0.12 + skyGlow * 0.35})`
      );
      horizonGrad.addColorStop(
        1,
        `rgba(197, 161, 107, ${0.06 + skyGlow * 0.28})`
      );
      ctx.fillStyle = horizonGrad;
      ctx.fillRect(0, height * 0.58, width, height * 0.42);

      // Ambient burst glow flashes
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(246, 228, 188, ${f.alpha})`);
        grad.addColorStop(0.45, `rgba(197, 161, 107, ${f.alpha * 0.35})`);
        grad.addColorStop(1, "rgba(7, 29, 25, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        f.alpha *= 0.89;
        if (f.alpha < 0.01) flashes.splice(i, 1);
      }

      // Subtle twinkling stars
      stars.forEach((s) => {
        const alpha = 0.22 + 0.5 * Math.sin(tick * 0.025 + s.phase);
        ctx.fillStyle = `rgba(246, 239, 223, ${Math.max(0.08, alpha)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Rockets ascending
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 11) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;

        ctx.strokeStyle = "rgba(231, 201, 141, 0.6)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        r.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        ctx.fillStyle = "#fff5dc";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.0, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          explode(r.x, r.y, r.color, r.scale);
          rockets.splice(i, 1);
        }
      }

      // Sparks falling with graceful willow trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 7) p.trail.shift();
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.966;
        p.vy = p.vy * 0.966 + p.gravity;
        p.life -= 1;

        const alpha = Math.max(0, p.life / p.maxLife);
        if (p.trail.length > 1) {
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.5;
          ctx.lineWidth = p.size * 0.72;
          ctx.beginPath();
          p.trail.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.life <= 0) {
          sparks.splice(i, 1);
        }
      }

      // Distant illuminated architectural skyline silhouette
      skyline.forEach((b) => {
        const bx = b.x * width;
        const bw = b.w * width;
        const bh = b.h * height;
        const by = height - bh;

        ctx.fillStyle = "#040f0c";
        ctx.fillRect(bx, by, bw + 1, bh);

        // Soft rim light from sky bursts
        if (skyGlow > 0.02) {
          ctx.fillStyle = `rgba(231, 201, 141, ${skyGlow * 0.25})`;
          ctx.fillRect(bx, by, bw, 1.2);
        }

        // Tiny warm architectural windows
        b.windows.forEach((win) => {
          const wx = bx + win.rx * bw;
          const wy = by + win.ry * bh;
          ctx.fillStyle = win.warm
            ? "rgba(231, 201, 141, 0.36)"
            : "rgba(246, 239, 223, 0.2)";
          ctx.fillRect(wx, wy, 2.2, 3.0);
        });
      });

      rafId = window.requestAnimationFrame(frame);
    };

    ctx.fillStyle = "#040f0d";
    ctx.fillRect(0, 0, width, height);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(endTimer);
      timers.forEach((id) => window.clearTimeout(id));
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", sizeCanvas);
    };
  }, [onComplete, onLaunch, onBurst, reducedMotion]);

  return (
    <section
      aria-label="New Year 2027 Celebration"
      className="fixed inset-0 z-50 bg-[#040f0d] overflow-hidden flex flex-col items-center justify-center"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Centered metallic 2027 reveal */}
      <div className="relative z-10 text-center px-5 pointer-events-none select-none safe-pl safe-pr -mt-10 sm:-mt-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="font-ui text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#E7C98D] mb-2 sm:mb-3"
        >
          Welcome To
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-6xl sm:text-8xl md:text-[8rem] font-normal tracking-[0.16em] foil-gold drop-shadow-[0_14px_44px_rgba(0,0,0,0.72)]"
        >
          2027
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.0, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="gold-rule-cover w-24 sm:w-32 mx-auto my-3 sm:my-4 origin-center"
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.5 }}
          className="font-editorial-quote italic text-2xl sm:text-3xl text-[#F6EFDF]/92"
        >
          A New Beginning
        </motion.p>
      </div>

      {/* Sound toggle (user gesture unlocks authentic firework SFX) */}
      {onToggleSound && (
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundOn ? "Mute celebration sound" : "Enable celebration sound"}
          className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1.25rem,env(safe-area-inset-left))] sm:left-10 z-20 min-h-[44px] inline-flex items-center gap-2 rounded-full border backdrop-blur-md px-4 sm:px-5 py-2 font-ui text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer touch-manipulation ${
            soundOn
              ? "border-[#E7C98D]/70 bg-[#123B30]/85 text-[#E7C98D]"
              : "border-[#C5A16B]/50 bg-[#071D19]/75 text-[#F6EFDF]/90 hover:border-[#E7C98D] hover:text-[#E7C98D]"
          }`}
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{soundOn ? "Sound On" : "Enable Sound"}</span>
        </button>
      )}

      {/* Skip Intro always visible */}
      <button
        type="button"
        onClick={onSkip}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] sm:right-10 z-20 min-h-[44px] rounded-full border border-[#C5A16B]/50 bg-[#071D19]/75 backdrop-blur-md px-5 py-2 font-ui text-[11px] uppercase tracking-[0.24em] text-[#F6EFDF]/90 hover:border-[#E7C98D] hover:text-[#E7C98D] transition-colors cursor-pointer touch-manipulation"
      >
        Skip Intro
      </button>
    </section>
  );
}
