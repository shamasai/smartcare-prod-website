import HomeClient from "@/components/home-client";
import { getSupabaseServer } from "@/lib/supabase-server";

export const revalidate = 3600; // ISR - revalidate every hour

// Title, description and OG come from the root layout; only the canonical is
// page-specific. It is set here rather than in the layout because a canonical
// there would be inherited by every page that does not override it.
export const metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  // Fetch all data in parallel with try/catch for each
  const [departmentsData, blogsData] = await Promise.all([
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
          // Newest first: the homepage blog section treats row 0 as the
          // featured/latest post.
          const { data, error } = await supabase
            .from("blogs")
            .select("*")
            .order("created_at", { ascending: false });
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
    ]);

  return (
    <HomeClient departmentsData={departmentsData} BlogsData={blogsData} />
  );
}
