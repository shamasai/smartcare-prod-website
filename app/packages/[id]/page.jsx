import { HealthPackages } from "@/components/health-packages";

/**
 * Health package detail.
 *
 * There is no per-package data behind this route — it shows the full package
 * list whatever id is in the URL — so its layout points the canonical at
 * /packages rather than letting the two compete in search results.
 */
export default function ServicePackageDetail() {
  return (
    <div className="container">
      <h1 className="sr-only">Health and lab packages at Smart Care Polyclinic</h1>
      <HealthPackages />
    </div>
  );
}
