import type { MetadataRoute } from "next";
import { SITE_URL, STATIC_BLOGS } from "@/lib/site";
import { TREATMENT_SLUGS } from "@/lib/aesthetics-data";
import { getSupabaseServer } from "@/lib/supabase-server";
import { getDoctorDirectory } from "@/lib/doctor-directory";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/team`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/departments`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/doctors`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/appointments/book`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/packages`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/aesthetics`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Treatment-technology pages: real content, previously absent from the map.
    {
      url: `${SITE_URL}/AIMachines/smart_ai`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/AIMachines/mnRF`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/AIMachines/GentleMax`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Smart Aesthetics treatments — one static page per catalogue entry
  const aestheticsRoutes: MetadataRoute.Sitemap = TREATMENT_SLUGS.map(
    (slug) => ({
      url: `${SITE_URL}/aesthetics/${slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })
  );

  // Static blog routes
  const staticBlogRoutes: MetadataRoute.Sitemap = STATIC_BLOGS.map((blog) => ({
    url: `${SITE_URL}/blogs/${blog.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic blogs from Supabase
  let dynamicBlogRoutes: MetadataRoute.Sitemap = [];
  try {
    const supabase = getSupabaseServer();
    const { data: blogs } = await supabase
      .from("blogs")
      .select("id, created_at, updated_at");

    if (blogs) {
      dynamicBlogRoutes = blogs.map((blog) => ({
        url: `${SITE_URL}/blogs/${blog.id}`,
        lastModified: new Date(blog.updated_at || blog.created_at),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));
    }
  } catch (error) {
    console.error("Sitemap: Failed to fetch blogs from Supabase", error);
  }

  // Dynamic departments from Supabase
  let departmentRoutes: MetadataRoute.Sitemap = [];
  try {
    const supabase = getSupabaseServer();
    const { data: departments } = await supabase
      .from("departments")
      .select("name")
      .eq("status", "Active")
      .eq("Coming_soon", false);

    if (departments) {
      departmentRoutes = departments.map((dept) => ({
        url: `${SITE_URL}/departments/${encodeURIComponent(dept.name)}`,
        lastModified: currentDate,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    }
  } catch (error) {
    console.error("Sitemap: Failed to fetch departments from Supabase", error);
  }

  // Doctors from Unite EMR — omitted when the gateway is unavailable rather
  // than failing the build.
  const doctors = await getDoctorDirectory();
  const doctorRoutes: MetadataRoute.Sitemap = doctors.map(
    (doctor: { name: string }) => ({
      url: `${SITE_URL}/doctors/${encodeURIComponent(doctor.name)}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  return [
    ...staticPages,
    ...aestheticsRoutes,
    ...staticBlogRoutes,
    ...dynamicBlogRoutes,
    ...departmentRoutes,
    ...doctorRoutes,
  ];
}
