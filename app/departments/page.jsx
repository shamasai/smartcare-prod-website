import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import department_hero from "../../public/Banners/Departments.jpg";
import { getSupabaseServer } from "@/lib/supabase-server";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { PageBanner } from "@/components/page-banner";

export const revalidate = 3600; // ISR - revalidate every hour

export const metadata = {
  title: "Our Departments",
  description:
    "Explore our medical departments at Smart Care Polyclinic Dubai: General Practitioner, Obstetrics & Gynaecology, and Dentistry. DHA-licensed specialists in Deira.",
  alternates: {
    canonical: `${SITE_URL}/departments`,
  },
  openGraph: {
    title: "Our Departments | Smart Care Polyclinic Dubai",
    description:
      "Explore our medical departments at Smart Care Polyclinic Dubai: General Practitioner, Obstetrics & Gynaecology, and Dentistry.",
    url: `${SITE_URL}/departments`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default async function DepartmentsPage() {
  let departmentsData = [];

  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("status", "Active")
      .order("sort_number", { ascending: true, nullsLast: true })
      .order("name", { ascending: true });

    if (!error && data) {
      departmentsData = data;
    }
  } catch (error) {
    console.error("Error fetching departments:", error);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <PageBanner
        src={department_hero}
        alt="Our departments at Smart Care Polyclinic"
      />

      <section className="w-full pt-10 pb-12 md:pt-12 md:pb-16 bg-gradient-to-b from-brand-blue/10 to-brand-blue/5">
        <div className="container !py-0 px-4 md:px-6">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Our Departments
            </h1>
            <p className="mx-auto mt-3 max-w-[700px] text-muted-foreground md:text-lg">
              Specialist care across general practice, gynaecology, dentistry,
              dermatology, internal medicine and aesthetics — all under one roof
              in Deira, Dubai.
            </p>
          </div>

          {departmentsData.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No active departments found at the moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {departmentsData.map((department, index) => {
                const isComingSoon = department.Coming_soon === true;

                return (
                  <div
                    // Not every row carries an id; name is unique per
                    // department, and the index is the last resort.
                    key={department.id ?? department.name ?? index}
                    className={`group relative bg-white overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      isComingSoon ? "opacity-85" : ""
                    }`}
                  >
                    {/* Coming Soon Badge */}
                    {isComingSoon && (
                      <div className="absolute top-2 right-1 z-30 bg-red-500 text-white text-xs font-bold px-6 py-3 rounded-full shadow-md transform rotate-6">
                        Coming Soon
                      </div>
                    )}

                    <div className="relative h-[200px] w-full">
                      <Image
                        src={
                          department.cover_img &&
                          department.cover_img.trim() !== ""
                            ? department.cover_img
                            : "/placeholder.svg?height=200&width=400&text=No+Image"
                        }
                        alt={department.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>

                    <div className="bg-white p-6 relative z-20">
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-blue transition-colors">
                        {department.name}
                      </h3>

                      <p className="text-muted-foreground group-hover:text-gray-700 transition-colors min-h-[4.5rem]">
                        {department?.short_desc?.length > 175
                          ? `${department.short_desc.slice(0, 175)}...`
                          : department.short_desc || "No description available"}
                      </p>

                      <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-brand-blue/20 transition-colors">
                        {isComingSoon ? (
                          <span className="inline-flex items-center text-gray-400 font-medium cursor-not-allowed">
                            Learn More <ChevronRight className="ml-1 h-4 w-4" />
                          </span>
                        ) : (
                          <Link
                            href={`/departments/${department.name}`}
                            className="inline-flex items-center text-brand-blue font-medium hover:text-brand-red transition-colors"
                          >
                            Learn More <ChevronRight className="ml-1 h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
