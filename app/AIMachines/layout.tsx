import type React from "react";
import { Cormorant_Garamond } from "next/font/google";
import "../aesthetics/aesthetics.css";
import "./machines.css";

/**
 * Same accent face as the Smart Aesthetics section, used by the hero quote.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/**
 * The device pages share the Smart Aesthetics design system, so they need the
 * same `.sa` wrapper that switches it on — every rule in both stylesheets is
 * scoped to it, and the site header and footer stay outside and unaffected.
 */
export default function MachinesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`sa ${cormorant.variable}`}>{children}</div>;
}
