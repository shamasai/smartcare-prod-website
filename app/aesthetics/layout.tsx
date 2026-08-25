import type React from "react";
import { Cormorant_Garamond } from "next/font/google";
import "./aesthetics.css";

/**
 * The Smart Aesthetics section's accent face — used for the card hooks and the
 * treatment hero quote. Montserrat and Poppins come from the root layout.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/**
 * Every rule in aesthetics.css is scoped to `.sa`, so this wrapper is what
 * switches the section's design system on. The site header and footer stay
 * outside it and are unaffected.
 */
export default function AestheticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`sa ${cormorant.variable}`}>{children}</div>;
}
