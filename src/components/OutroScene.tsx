"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { BookOpen, RotateCcw } from "lucide-react";

interface OutroSceneProps {
  onOpenBookAgain: () => void;
  onReplayAll: () => void;
  reducedMotion?: boolean;
}

/**
 * Serene dawn-horizon outro — visually distinct from the fireworks intro.
 * Gentle ascending golden embers over a calm emerald-to-dawn horizon.
 */
export function OutroScene({
  onOpenBookAgain,
  onReplayAll,
  reducedMotion = false,
}: OutroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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

    const onResize = () => {
      sizeCanvas();
    };
    window.addEventListener("resize", onResize);

    const embers = Array.from({ length: 54 }, (_, i) => ({
      x: ((i * 73.1) % 100) / 100,
      y: Math.random(),
      r: 0.9 + (i % 3) * 0.75,
      vy: 0.00028 + (i % 5) * 0.00014,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.00008 + (i % 3) * 0.00004)),
      phase: i * 0.9,
    }));

    let rafId = 0;
    let tick = 0;

    const frame = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      embers.forEach((e) => {
        e.y -= e.vy;
        e.x += e.vx + Math.sin(tick * 0.012 + e.phase) * 0.00015;
        if (e.y < -0.05) {
          e.y = 1.05;
          e.x = Math.random();
        }
        const alpha = 0.22 + 0.38 * Math.sin(tick * 0.025 + e.phase);
        const grad = ctx.createRadialGradient(
          e.x * width,
          e.y * height,
          0,
          e.x * width,
          e.y * height,
          e.r * 3.8
        );
        grad.addColorStop(0, `rgba(243, 223, 180, ${Math.max(0.08, alpha)})`);
        grad.addColorStop(1, "rgba(198, 164, 106, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x * width, e.y * height, e.r * 3.8, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [reducedMotion]);

  return (
    <section
      aria-label="Closing reflection"
      className="relative min-h-dvh w-full overflow-hidden flex flex-col items-center justify-center px-5 sm:px-10 py-10 sm:py-14 safe-pt safe-pb safe-pl safe-pr text-center"
      style={{
        background:
          "linear-gradient(180deg, #051310 0%, #09241e 42%, #133c33 74%, #2d5549 90%, #5c573f 100%)",
      }}
    >
      {/* Subtle warm dawn horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(230, 200, 143, 0.32) 0%, rgba(198, 164, 106, 0.1) 42%, transparent 72%)",
        }}
      />

      {/* Ascending golden dawn embers */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      <div className="relative z-10 max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-ui text-[10.5px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.34em] text-[#C6A46A] mb-4 sm:mb-6"
        >
          And So The Cover Closes
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial-quote italic text-[1.4rem] sm:text-[2.1rem] leading-[1.38] text-[#F5EBD7]"
        >
          &ldquo;Every good story closes gently — leaving a little warmth behind for the days still to come.&rdquo;
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.0, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="gold-rule-cover w-24 sm:w-28 mx-auto my-6 sm:my-8 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="text-[14.5px] sm:text-[17px] leading-[1.78] sm:leading-[1.82] text-[#E6DCC8]/92 max-w-md mx-auto"
        >
          May 2027 unfold quietly and kindly — bringing peace of mind, steady growth, and moments worth remembering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.15 }}
          className="mt-7 sm:mt-9 space-y-1.5"
        >
          <h2 className="font-heading text-[2rem] sm:text-5xl font-normal tracking-wide foil-gold leading-tight">
            Happy New Year 2027
          </h2>
          <p className="font-editorial-quote italic text-xl sm:text-2xl text-[#F5EBD7]">
            Sharfa Ma&apos;am
          </p>
          <p className="font-ui text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] text-[#C6A46A]/85 pt-2">
            With respect, Aryan
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.5 }}
          className="mt-8 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 max-w-xs sm:max-w-none mx-auto"
        >
          <button
            type="button"
            onClick={onOpenBookAgain}
            className="btn-foil w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-ui text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer touch-manipulation"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open Book Again</span>
          </button>

          <button
            type="button"
            onClick={onReplayAll}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#C6A46A]/45 bg-[#071D19]/60 px-6 py-3 font-ui text-xs uppercase tracking-[0.2em] text-[#F5EBD7] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Watch Intro</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
