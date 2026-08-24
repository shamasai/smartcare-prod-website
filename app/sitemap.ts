import type { MetadataRoute } from "next";
import { SITE_URL, STATIC_BLOGS } from "@/lib/site";
import { getSupabaseServer } from "@/lib/supabase-server";

// Backend URL for doctor API
const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "https://backend-9x8p.smartcareclinic.ae";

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
  ];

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

  // Dynamic doctors from backend API
  let doctorRoutes: MetadataRoute.Sitemap = [];
  try {
    const response = await fetch(`${BACKEND_URL}/v1/doctor/get-all`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 3600 },
    });
    if (response.ok) {
      const result = await response.json();
      const doctors = result.data || [];
      doctorRoutes = doctors.map(
        (doctor: { name: string; updated_at?: string }) => ({
          url: `${SITE_URL}/doctors/${encodeURIComponent(doctor.name)}`,
          lastModified: doctor.updated_at
            ? new Date(doctor.updated_at)
            : currentDate,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        })
      );
    }
  } catch (error) {
    console.error("Sitemap: Failed to fetch doctors from backend", error);
  }

  return [
    ...staticPages,
    ...staticBlogRoutes,
    ...dynamicBlogRoutes,
    ...departmentRoutes,
    ...doctorRoutes,
  ];
}
