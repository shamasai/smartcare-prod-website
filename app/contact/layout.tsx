import type React from "react";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

/**
 * The page itself is a client component, which cannot export `metadata` —
 * without this layout it inherits the site-wide title and description, leaving
 * duplicate metadata across the site.
 */
export const metadata = {
  title: "Contact Us",
  description:
    "Contact Smart Care Polyclinic in Deira, Dubai. Call +971 (0) 4379 3562, message us on WhatsApp, or visit us at 29 Doha Centre, Al Maktoum Rd.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | ${SITE_NAME}`,
    description:
      "Contact Smart Care Polyclinic in Deira, Dubai. Call +971 (0) 4379 3562, message us on WhatsApp, or visit us at 29 Doha Centre, Al Maktoum Rd.",
    url: `${SITE_URL}/contact`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
