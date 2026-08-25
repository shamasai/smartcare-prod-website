import type React from "react";
import { Cormorant_Garamond } from "next/font/google";
import "../aesthetics/aesthetics.css";
import "./about.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/**
 * About shares the Smart Aesthetics design system, so it needs the same `.sa`
 * wrapper that switches it on. The site header and footer stay outside it.
 */
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`sa ${cormorant.variable}`}>{children}</div>;
}
