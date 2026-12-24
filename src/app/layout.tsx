import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Instrument_Serif,
  Manrope,
} from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.title} — For ${SITE_CONFIG.recipient} | ${SITE_CONFIG.year}`,
  description: `${SITE_CONFIG.subtitle} Author: ${SITE_CONFIG.author}.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#142923",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${instrumentSerif.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="min-h-dvh bg-[#142923] text-[#202923] antialiased overflow-x-hidden selection:bg-[#C7A978]/30 selection:text-[#142923]">
        {children}
      </body>
    </html>
  );
}
