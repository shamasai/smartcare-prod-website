import type React from "react";

/**
 * Utility page: useful to the person using it, worthless in search results and
 * often carrying personal data, so it is kept out of the index.
 */
export const metadata = {
  title: "Login",
  description: "Sign in to your Smart Care Polyclinic account to manage appointments.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
