"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { BookOpen } from "lucide-react";
import { audioEngine } from "@/lib/audioEngine";
import { FireworksIntro } from "./FireworksIntro";
import { AudioControls } from "./AudioControls";
import { OutroScene } from "./OutroScene";

const RealisticBook3D = dynamic(
  () => import("./RealisticBook3D").then((m) => m.RealisticBook3D),
  { ssr: false }
);

const BookReader = dynamic(
  () => import("./BookReader").then((m) => m.BookReader),
  { ssr: false }
);

type Stage = "fireworks" | "cover" | "reading" | "outro";

export function BookExperience() {
  const [stage, setStage] = useState<Stage>("fireworks");
  const [bookOpening, setBookOpening] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    try {
      const saved = sessionStorage.getItem("book-audio-muted");
      if (saved === "true") setMuted(true);
    } catch {
      // ignore storage errors
    }

    return () => {
      mq.removeEventListener("change", onChange);
      audioEngine.dispose();
    };
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audioEngine.setMuted(next);
      try {
        sessionStorage.setItem("book-audio-muted", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleOpenBook = useCallback(() => {
    audioEngine.unlock();
    audioEngine.setMuted(muted);
    if (!muted) {
      audioEngine.startMusic();
      audioEngine.playBookOpen();
    }

    setBookOpening(true);
    window.setTimeout(() => {
      setStage("reading");
      setBookOpening(false);
    }, reducedMotion ? 160 : 880);
  }, [muted, reducedMotion]);

  const handlePageTurn = useCallback(() => {
    audioEngine.playPageTurn();
  }, []);

  const handleBurst = useCallback(() => {
    audioEngine.playFireworkBurst();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {stage === "fireworks" && (
          <motion.div
            key="fireworks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <FireworksIntro
              onComplete={() => setStage("cover")}
              onSkip={() => setStage("cover")}
              onBurst={handleBurst}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}

        {stage === "cover" && (
          <motion.section
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="relative min-h-dvh w-full stage-emerald flex flex-col justify-between px-5 sm:px-8 safe-pt safe-pb overflow-hidden"
          >
            <header className="relative z-20 max-w-5xl w-full mx-auto flex items-center justify-between py-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C6A46A]">
                2027
              </span>
              <div className="flex items-center gap-3">
                <AudioControls muted={muted} onToggleMute={handleToggleMute} />
                <button
                  type="button"
                  onClick={() => setStage("fireworks")}
                  className="font-ui text-[11px] uppercase tracking-[0.22em] text-[#F5EBD7]/70 hover:text-[#C6A46A] transition-colors cursor-pointer"
                >
                  Replay Intro
                </button>
              </div>
            </header>

            <main className="relative z-10 flex-1 flex flex-col items-center justify-center">
              <div className="w-full max-w-3xl mx-auto">
                <RealisticBook3D
                  opening={bookOpening}
                  reducedMotion={reducedMotion}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: bookOpening ? 0 : 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="flex flex-col items-center text-center gap-3 mt-1"
              >
                <button
                  type="button"
                  onClick={handleOpenBook}
                  className="btn-foil inline-flex items-center gap-2.5 rounded-full px-9 py-3.5 font-ui text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Book</span>
                </button>
                <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-[#F5EBD7]/55">
                  Written by Aryan · Drag or swipe pages to read
                </p>
              </motion.div>
            </main>

            <div className="h-3" />
          </motion.section>
        )}

        {stage === "reading" && (
          <motion.div
            key="reading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <BookReader
              onBackToCover={() => setStage("cover")}
              onReplayIntro={() => setStage("fireworks")}
              onPageTurn={handlePageTurn}
              onFinishBook={() => setStage("outro")}
              muted={muted}
              onToggleMute={handleToggleMute}
            />
          </motion.div>
        )}

        {stage === "outro" && (
          <motion.div
            key="outro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            <OutroScene
              onOpenBookAgain={() => setStage("cover")}
              onReplayAll={() => setStage("fireworks")}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
