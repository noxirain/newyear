export const DESIGN_TOKENS = {
  colors: {
    midnightEmerald: "#071D19",
    royalForest: "#123B30",
    burgundy: "#542D36",
    antiqueChampagne: "#C5A16B",
    warmGold: "#E7C98D",
    premiumIvory: "#F6EFDF",
    warmPaper: "#EDE2CC",
    darkInk: "#25231F",
    mutedInk: "#5C584F",
  },
  typography: {
    heading: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
    quote: "var(--font-instrument-serif), 'Instrument Serif', Georgia, serif",
    body: "var(--font-dm-sans), 'DM Sans', system-ui, sans-serif",
    ui: "var(--font-manrope), 'Manrope', system-ui, sans-serif",
  },
  shadows: {
    bookDeep: "0 42px 84px -18px rgba(0, 0, 0, 0.78)",
    goldGlow: "0 16px 40px -12px rgba(197, 161, 107, 0.45)",
  },
  motion: {
    easeEditorial: [0.22, 1, 0.36, 1] as const,
    easeSlow: [0.16, 1, 0.3, 1] as const,
    durationStage: 0.72,
    durationReveal: 0.85,
  },
} as const;
