import type React from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { SITE_NAME, OG_IMAGE, getSiteUrl } from "@/lib/site";
import { PACKAGE_PRICE_FROM } from "@/lib/packages";
import "../aesthetics/aesthetics.css";
import "./packages.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/**
 * The `from` price is read from lib/packages.ts, so the description cannot
 * advertise a figure the cards contradict.
 */
const TITLE = "Healthcare Packages in Dubai";

const DESCRIPTION =
  `Health check, pregnancy and lab packages in Deira, Dubai — screening, ` +
  `antenatal care and blood panels at Smart Care Polyclinic. From AED ${PACKAGE_PRICE_FROM}.`;

const KEYWORDS = [
  "health package dubai",
  "pregnancy package dubai",
  "health checkup dubai price",
  "blood test deira",
  "lab package dubai",
  "antenatal package dubai",
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS.join(", "),
  alternates: { canonical: "/packages" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${getSiteUrl()}/packages`,
    type: "website",
    locale: "en_AE",
    siteName: SITE_NAME,
    images: OG_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
};

/**
 * The `.sa` wrapper covers the list *and* the detail pages beneath it, so both
 * run on the same design system — the standard blue one, deliberately not the
 * `sa--luxe` palette that Smart Aesthetics carries.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`sa ${cormorant.variable}`}>{children}</div>;
}
