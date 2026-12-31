"use client";

import React from "react";

interface ChapterMotifProps {
  chapterNumber?: string;
}

/**
 * Subtle, meaningful editorial SVG accent unique to each chapter.
 * Rendered softly inside the ivory page background so it enriches the
 * storytelling without ever competing with the typography.
 */
export function ChapterMotif({ chapterNumber }: ChapterMotifProps) {
  if (!chapterNumber) return null;

  const base = "pointer-events-none select-none absolute bottom-10 right-5 w-24 h-24 sm:w-28 sm:h-28 opacity-[0.14] text-[#542D36]";

  if (chapterNumber.startsWith("Chapter I ")) {
    // Soft morning light rays & gentle botanical leaf
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M22 98C36 66 64 42 102 28" stroke="#123B30" strokeWidth="1.2" />
        <path d="M44 76C32 62 34 46 48 40C54 54 54 68 44 76Z" stroke="#123B30" strokeWidth="1" fill="#C5A16B" fillOpacity="0.25" />
        <path d="M64 56C56 40 62 28 78 24C80 38 76 50 64 56Z" stroke="#123B30" strokeWidth="1" fill="#C5A16B" fillOpacity="0.2" />
        <path d="M58 62C72 58 84 62 90 74C76 76 66 72 58 62Z" stroke="#123B30" strokeWidth="1" />
        <line x1="88" y1="12" x2="108" y2="38" stroke="#C5A16B" strokeWidth="0.9" />
      </svg>
    );
  }

  if (chapterNumber === "Chapter I") {
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M22 98C36 66 64 42 102 28" stroke="#123B30" strokeWidth="1.2" />
        <path d="M44 76C32 62 34 46 48 40C54 54 54 68 44 76Z" stroke="#123B30" strokeWidth="1" fill="#C5A16B" fillOpacity="0.25" />
        <path d="M64 56C56 40 62 28 78 24C80 38 76 50 64 56Z" stroke="#123B30" strokeWidth="1" fill="#C5A16B" fillOpacity="0.2" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter II")) {
    // Refined architectural arches & compass geometry
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M20 96V60C20 38 38 20 60 20C82 20 100 38 100 60V96" stroke="#123B30" strokeWidth="1.1" />
        <path d="M36 96V64C36 50 47 38 60 38C73 38 84 50 84 64V96" stroke="#C5A16B" strokeWidth="1" />
        <line x1="60" y1="14" x2="60" y2="96" stroke="#542D36" strokeWidth="0.8" strokeDasharray="3 4" />
        <line x1="14" y1="96" x2="106" y2="96" stroke="#123B30" strokeWidth="1" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter III")) {
    // Delicate botanical sprig
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M60 102V22" stroke="#123B30" strokeWidth="1.1" />
        <path d="M60 80C44 74 36 62 34 48C48 52 56 64 60 80Z" stroke="#123B30" strokeWidth="1" fill="#C5A16B" fillOpacity="0.2" />
        <path d="M60 66C76 60 84 48 86 34C72 38 64 50 60 66Z" stroke="#123B30" strokeWidth="1" fill="#C5A16B" fillOpacity="0.2" />
        <circle cx="60" cy="20" r="4" stroke="#542D36" strokeWidth="1" fill="#C5A16B" fillOpacity="0.45" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter IV")) {
    // Subtle concentric listening ripples
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <circle cx="60" cy="60" r="14" stroke="#542D36" strokeWidth="1" />
        <circle cx="60" cy="60" r="28" stroke="#C5A16B" strokeWidth="0.9" />
        <circle cx="60" cy="60" r="42" stroke="#123B30" strokeWidth="0.8" strokeDasharray="3 4" />
        <circle cx="60" cy="60" r="3.5" fill="#542D36" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter V")) {
    // Quiet windowpane & warm beam
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <rect x="28" y="22" width="64" height="76" stroke="#123B30" strokeWidth="1" />
        <line x1="60" y1="22" x2="60" y2="98" stroke="#C5A16B" strokeWidth="0.9" />
        <line x1="28" y1="58" x2="92" y2="58" stroke="#C5A16B" strokeWidth="0.9" />
        <path d="M28 98L92 70V98H28Z" fill="#C5A16B" fillOpacity="0.22" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter VI")) {
    // Distant horizon with two softly illuminated points
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <line x1="12" y1="74" x2="108" y2="74" stroke="#123B30" strokeWidth="1" />
        <path d="M26 70Q60 32 94 70" stroke="#C5A16B" strokeWidth="0.9" strokeDasharray="3 4" />
        <circle cx="26" cy="70" r="5" fill="#C5A16B" fillOpacity="0.5" />
        <circle cx="26" cy="70" r="2.2" fill="#542D36" />
        <circle cx="94" cy="70" r="5" fill="#C5A16B" fillOpacity="0.5" />
        <circle cx="94" cy="70" r="2.2" fill="#123B30" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter VII")) {
    // Sunrise horizon & delicate golden pathway
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M36 74A24 24 0 0 1 84 74" stroke="#C5A16B" strokeWidth="1.2" fill="#C5A16B" fillOpacity="0.2" />
        <line x1="12" y1="74" x2="108" y2="74" stroke="#123B30" strokeWidth="1" />
        <path d="M56 74L32 102H88L64 74" stroke="#C5A16B" strokeWidth="0.9" />
        <line x1="60" y1="36" x2="60" y2="24" stroke="#C5A16B" strokeWidth="1" />
        <line x1="36" y1="46" x2="28" y2="38" stroke="#C5A16B" strokeWidth="0.9" />
        <line x1="84" y1="46" x2="92" y2="38" stroke="#C5A16B" strokeWidth="0.9" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter VIII")) {
    // Gentle balanced diamond & stem ornament
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M60 20L88 60L60 100L32 60Z" stroke="#542D36" strokeWidth="1" />
        <path d="M60 36L76 60L60 84L44 60Z" stroke="#C5A16B" strokeWidth="0.9" fill="#C5A16B" fillOpacity="0.18" />
        <circle cx="60" cy="60" r="3" fill="#123B30" />
      </svg>
    );
  }

  if (chapterNumber.startsWith("Chapter IX")) {
    // Dawn horizon arc with rising star
    return (
      <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" className={base}>
        <path d="M16 82Q60 54 104 82" stroke="#123B30" strokeWidth="1.1" />
        <path d="M60 24L62.4 33.6L72 36L62.4 38.4L60 48L57.6 38.4L48 36L57.6 33.6Z" fill="#C5A16B" />
      </svg>
    );
  }

  return null;
}
