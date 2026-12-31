"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Music,
  BookOpenText,
  Flame,
} from "lucide-react";

interface AudioControlsProps {
  muted: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  fireworksEnabled: boolean;
  volume: number;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onToggleFireworks: () => void;
  onVolumeChange: (vol: number) => void;
}

export function AudioControls({
  muted,
  musicEnabled,
  sfxEnabled,
  fireworksEnabled,
  volume,
  onToggleMute,
  onToggleMusic,
  onToggleSfx,
  onToggleFireworks,
  onVolumeChange,
}: AudioControlsProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onOutside);
    return () => window.removeEventListener("mousedown", onOutside);
  }, [open]);

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1.5">
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? "Enable sound" : "Mute all sound"}
        title={muted ? "Enable sound" : "Mute all sound"}
        className={`inline-flex items-center justify-center gap-1.5 h-10 min-w-[40px] px-2.5 sm:px-3.5 rounded-full border transition-colors cursor-pointer touch-manipulation font-ui text-[10.5px] uppercase tracking-[0.16em] ${
          muted
            ? "border-[#C5A16B]/30 text-[#F6EFDF]/68 hover:text-[#F6EFDF] bg-[#071D19]/75"
            : "border-[#E7C98D]/65 text-[#E7C98D] bg-[#123B30]/85 hover:bg-[#123B30]"
        }`}
      >
        {muted ? (
          <VolumeX className="w-3.5 h-3.5" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
        <span className="hidden sm:inline">{muted ? "Sound Off" : "Sound On"}</span>
      </button>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Audio settings"
        title="Audio settings"
        className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer touch-manipulation ${
          open
            ? "border-[#E7C98D] bg-[#123B30] text-[#E7C98D]"
            : "border-[#C5A16B]/30 bg-[#071D19]/75 text-[#F6EFDF]/75 hover:border-[#C5A16B] hover:text-[#E7C98D]"
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Audio preferences"
          className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-[#C5A16B]/38 bg-[#071D19]/96 backdrop-blur-xl p-4 shadow-[0_24px_48px_rgba(0,0,0,0.68)] space-y-3"
        >
          <p className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#C5A16B]">
            Audio Controls
          </p>

          <button
            type="button"
            onClick={onToggleFireworks}
            className="w-full flex items-center justify-between text-left py-1.5 text-xs text-[#F6EFDF] cursor-pointer hover:text-[#E7C98D] transition-colors"
          >
            <span className="inline-flex items-center gap-2 font-ui">
              <Flame className="w-3.5 h-3.5 text-[#C5A16B]" />
              Fireworks Sound
            </span>
            <span
              className={`font-ui text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                fireworksEnabled && !muted
                  ? "border-[#E7C98D]/60 text-[#E7C98D] bg-[#123B30]/80"
                  : "border-[#C5A16B]/25 text-[#F6EFDF]/50"
              }`}
            >
              {fireworksEnabled ? "On" : "Off"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            className="w-full flex items-center justify-between text-left py-1.5 text-xs text-[#F6EFDF] cursor-pointer hover:text-[#E7C98D] transition-colors"
          >
            <span className="inline-flex items-center gap-2 font-ui">
              <Music className="w-3.5 h-3.5 text-[#C5A16B]" />
              Background Music
            </span>
            <span
              className={`font-ui text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                musicEnabled && !muted
                  ? "border-[#E7C98D]/60 text-[#E7C98D] bg-[#123B30]/80"
                  : "border-[#C5A16B]/25 text-[#F6EFDF]/50"
              }`}
            >
              {musicEnabled ? "On" : "Off"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            className="w-full flex items-center justify-between text-left py-1.5 text-xs text-[#F6EFDF] cursor-pointer hover:text-[#E7C98D] transition-colors"
          >
            <span className="inline-flex items-center gap-2 font-ui">
              <BookOpenText className="w-3.5 h-3.5 text-[#C5A16B]" />
              Page-Turn Sound
            </span>
            <span
              className={`font-ui text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                sfxEnabled && !muted
                  ? "border-[#E7C98D]/60 text-[#E7C98D] bg-[#123B30]/80"
                  : "border-[#C5A16B]/25 text-[#F6EFDF]/50"
              }`}
            >
              {sfxEnabled ? "On" : "Off"}
            </span>
          </button>

          <div className="pt-1 space-y-1.5">
            <div className="flex items-center justify-between font-ui text-[10px] uppercase tracking-[0.18em] text-[#F6EFDF]/70">
              <span>Master Volume</span>
              <span className="tabular-nums text-[#E7C98D]">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={muted ? 0 : volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              aria-label="Master volume"
              className="w-full gold-slider cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            className="w-full mt-1 rounded-full border border-[#C5A16B]/35 py-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[#F6EFDF]/85 hover:border-[#E7C98D] hover:text-[#E7C98D] transition-colors cursor-pointer"
          >
            {muted ? "Unmute All" : "Mute All"}
          </button>
        </div>
      )}
    </div>
  );
}
