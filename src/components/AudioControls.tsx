"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AudioControlsProps {
  muted: boolean;
  onToggleMute: () => void;
}

export function AudioControls({ muted, onToggleMute }: AudioControlsProps) {
  return (
    <button
      type="button"
      onClick={onToggleMute}
      aria-label={muted ? "Unmute sound" : "Mute sound"}
      title={muted ? "Unmute piano" : "Mute piano"}
      className={`inline-flex items-center justify-center gap-1.5 h-10 min-w-[40px] px-2.5 sm:px-3.5 rounded-full border transition-colors cursor-pointer touch-manipulation font-ui text-[11px] uppercase tracking-[0.18em] ${
        muted
          ? "border-[#C6A46A]/30 text-[#F5EBD7]/65 hover:text-[#F5EBD7] bg-[#071D19]/75"
          : "border-[#C6A46A]/65 text-[#C6A46A] bg-[#10352C]/80 hover:bg-[#10352C]"
      }`}
    >
      {muted ? (
        <VolumeX className="w-3.5 h-3.5" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      <span className="hidden sm:inline">{muted ? "Unmute" : "Mute"}</span>
    </button>
  );
}
