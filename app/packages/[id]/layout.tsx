import type React from "react";

/**
 * The `.sa` wrapper, the Cormorant variable and the stylesheets all come from
 * app/packages/layout.tsx, which wraps this route too. Nesting a second `.sa`
 * here would re-declare every custom property for no benefit.
 *
 * Metadata is per package and lives in page.tsx.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
