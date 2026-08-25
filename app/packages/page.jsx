import package_hero from "../../public/Banners/Package_banner.jpg";
import { PageBanner } from "@/components/page-banner";
import { HealthPackages } from "@/components/health-packages";

/**
 * Health and lab packages.
 *
 * This page used to fetch a package list from the retired legacy backend and
 * render an empty grid, while the real content — the three health packages and
 * the lab panels — sat on /packages/[id], a URL nothing links to. Both now
 * render the same block, and the page needs no client-side fetching, so its
 * content is in the HTML.
 */
export default function PackagesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageBanner
        src={package_hero}
        alt="Health packages at Smart Care Polyclinic"
      />

      <section className="w-full pt-10 pb-4 md:pt-12">
        <div className="container !py-0 px-4 md:px-6">
          <div className="mb-2 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Health Packages
            </h1>
            <p className="mx-auto mt-3 max-w-[700px] text-muted-foreground md:text-lg">
              Screening and blood-panel bundles at Smart Care Polyclinic, Deira
              — each one includes a doctor consultation to talk the results
              through.
            </p>
          </div>
        </div>
      </section>

      <HealthPackages />
    </div>
  );
}
