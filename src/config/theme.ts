export const THEME = {
  colors: {
    primaryBg: "#F7F3E9", // warm ivory
    secondaryBg: "#EEE6D8", // soft parchment
    sage: "#87967B", // sage green
    deepOlive: "#455644", // deep olive
    mutedRose: "#C99B92", // muted rose
    champagneGold: "#C8AD78", // champagne gold
    softBrown: "#806C59", // soft brown
    textMain: "#302C29", // main text
    textSecondary: "#746D63", // secondary text
    nightBg: "#25352F", // night section background
    nightAccent: "#D9C49A", // night section accent
  },
  motion: {
    easeGentle: [0.22, 1, 0.36, 1] as const,
    easeSoft: [0.4, 0, 0.2, 1] as const,
    durationFast: 0.45,
    durationMedium: 0.8,
    durationSlow: 1.25,
    durationReveal: 1.5,
  },
  layout: {
    maxReadingWidth: "42rem",
    maxWideWidth: "68rem",
  },
} as const;

export type ThemeColors = typeof THEME.colors;
