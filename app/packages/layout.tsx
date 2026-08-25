import type React from "react";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

/**
 * The page itself is a client component, which cannot export `metadata` —
 * without this layout it inherits the site-wide title and description, leaving
 * duplicate metadata across the site.
 */
export const metadata = {
  title: "Health Packages",
  description:
    "Health check packages at Smart Care Polyclinic Dubai — blood panels, consultation and screening bundles for men, women and families in Deira.",
  alternates: { canonical: "/packages" },
  openGraph: {
    title: `Health Packages | ${SITE_NAME}`,
    description:
      "Health check packages at Smart Care Polyclinic Dubai — blood panels, consultation and screening bundles for men, women and families in Deira.",
    url: `${SITE_URL}/packages`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
