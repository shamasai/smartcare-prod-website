import HomeClient from "@/components/home-client";
import { getSupabaseServer } from "@/lib/supabase-server";

export const revalidate = 3600; // ISR - revalidate every hour

// Backend URL for doctor API
const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "https://backend-9x8p.smartcareclinic.ae";

export default async function Home() {
  // Fetch all data in parallel with try/catch for each
  const [departmentsData, blogsData, bannersData, doctorsData] =
    await Promise.all([
      // Departments
      (async () => {
        try {
          const supabase = getSupabaseServer();
          const { data, error } = await supabase
            .from("departments")
            .select("*")
            .eq("status", "Active")
            .eq("Coming_soon", false)
            .order("created_at", { ascending: false });
          if (error) {
            console.error("Error fetching departments:", error);
            return [];
          }
          return data || [];
        } catch (error) {
          console.error("Error fetching departments:", error);
          return [];
        }
      })(),

      // Blogs
      (async () => {
        try {
          const supabase = getSupabaseServer();
          const { data, error } = await supabase.from("blogs").select("*");
          if (error) {
            console.error("Error fetching blogs:", error);
            return [];
          }
          return data || [];
        } catch (error) {
          console.error("Error fetching blogs:", error);
          return [];
        }
      })(),

      // Carousel/Banners
      (async () => {
        try {
          const supabase = getSupabaseServer();
          const { data, error } = await supabase
            .from("carousel")
            .select("*")
            .order("slide_number", { ascending: true, nullsLast: true })
            .order("created_at", { ascending: false });
          if (error) {
            console.error("Error fetching carousel:", error);
            return [];
          }
          return data || [];
        } catch (error) {
          console.error("Error fetching carousel:", error);
          return [];
        }
      })(),

      // Doctors
      (async () => {
        try {
          const response = await fetch(`${BACKEND_URL}/v1/doctor/get-all`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            next: { revalidate: 3600 },
          });
          if (response.ok) {
            const result = await response.json();
            return result?.data || [];
          }
          return [];
        } catch (error) {
          console.error("Error fetching doctors:", error);
          return [];
        }
      })(),
    ]);

  return (
    <HomeClient
      doctorsData={doctorsData}
      departmentsData={departmentsData}
      BlogsData={blogsData}
      BannersData={bannersData}
    />
  );
}
