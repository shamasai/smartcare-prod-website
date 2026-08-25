import type React from "react";

/**
 * Utility page: useful to the person using it, worthless in search results and
 * often carrying personal data, so it is kept out of the index.
 */
export const metadata = {
  title: "My Account",
  description: "Your Smart Care Polyclinic account — appointments, details and history.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
