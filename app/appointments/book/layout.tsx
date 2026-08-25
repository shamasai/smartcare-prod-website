import type React from "react";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

/**
 * The page itself is a client component, which cannot export `metadata` —
 * without this layout it inherits the site-wide title and description, leaving
 * duplicate metadata across the site.
 */
export const metadata = {
  title: "Book an Appointment",
  description:
    "Book a DHA-licensed doctor at Smart Care Polyclinic, Deira Dubai in under a minute. Choose your doctor and time, and get confirmation by WhatsApp and SMS.",
  alternates: { canonical: "/appointments/book" },
  openGraph: {
    title: `Book an Appointment | ${SITE_NAME}`,
    description:
      "Book a DHA-licensed doctor at Smart Care Polyclinic, Deira Dubai in under a minute. Choose your doctor and time, and get confirmation by WhatsApp and SMS.",
    url: `${SITE_URL}/appointments/book`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
