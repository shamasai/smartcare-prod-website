import type React from "react";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

/**
 * The page itself is a client component, which cannot export `metadata` —
 * without this layout it inherits the site-wide title and description, leaving
 * duplicate metadata across the site.
 */
export const metadata = {
  title: "Meet the Team",
  description:
    "Meet the DHA-licensed doctors, nurses and support team at Smart Care Polyclinic in Deira, Dubai — general practice, gynaecology, dentistry, dermatology and aesthetics.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: `Meet the Team | ${SITE_NAME}`,
    description:
      "Meet the DHA-licensed doctors, nurses and support team at Smart Care Polyclinic in Deira, Dubai — general practice, gynaecology, dentistry, dermatology and aesthetics.",
    url: `${SITE_URL}/team`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
