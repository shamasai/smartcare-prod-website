import type React from "react";
import { SITE_NAME } from "@/lib/site";

/**
 * The package detail page is a client component fed by the legacy backend, so
 * it cannot export metadata and its content is not server-rendered. A distinct
 * title at least keeps it from duplicating /packages.
 */
export const metadata = {
  title: "Health Package Details",
  description: `Health and lab package inclusions and pricing at ${SITE_NAME}, Deira Dubai.`,
  // This route has no per-package data — it renders the full list whatever id
  // is in the URL — so /packages is the canonical version of this content.
  alternates: { canonical: "/packages" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
