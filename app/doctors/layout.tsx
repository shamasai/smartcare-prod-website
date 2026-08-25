import type React from "react";
import { Cormorant_Garamond } from "next/font/google";
import "../aesthetics/aesthetics.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/**
 * The doctors pages use the shared design system for their hero only — the
 * `.sa` wrapper is applied to that section inside the page rather than here,
 * so the existing card grid below keeps its own styling untouched.
 *
 * This layout exists to load the stylesheet and the accent face for it.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={cormorant.variable}>{children}</div>;
}
