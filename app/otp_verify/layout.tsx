import type React from "react";

/** Transient, personal or data-dependent — never useful in search results. */
export const metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
