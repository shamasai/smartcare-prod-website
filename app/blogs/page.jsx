import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { getSupabaseServer } from "@/lib/supabase-server";
import { SITE_URL, STATIC_BLOGS, OG_IMAGE } from "@/lib/site";

export const revalidate = 3600; // ISR - revalidate every hour

export const metadata = {
  title: "Health Blog",
  description:
    "Expert health insights from Smart Care Polyclinic Dubai. Read about AI diagnostics, fatigue causes, vitamin D deficiency, skin health, and more from our Deira clinic doctors.",
  alternates: {
    canonical: `${SITE_URL}/blogs`,
  },
  openGraph: {
    title: "Health Blog | Smart Care Polyclinic Dubai",
    description:
      "Expert health insights from Smart Care Polyclinic Dubai. Read about AI diagnostics, fatigue causes, vitamin D deficiency, and more.",
    url: `${SITE_URL}/blogs`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default async function BlogsPage() {
  // Fetch dynamic blogs from Supabase
  let dynamicBlogs = [];
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("blogs")
      .select("id, title, des, img, created_at")
      .order("created_at", { ascending: false });

    if (!error && data) {
      dynamicBlogs = data;
    }
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-brand-blue/10 to-white">
        <div className="container px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Health Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert health insights and medical advice from our team of
            DHA-licensed doctors at Smart Care Polyclinic Dubai.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-brand-blue/5 to-white">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Dynamic blogs from Supabase */}
            {dynamicBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group relative bg-white overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-[200px] w-full">
                  <Image
                    src={
                      blog.img && blog.img.trim() !== ""
                        ? blog.img
                        : "/placeholder.svg?height=200&width=400&text=Blog"
                    }
                    alt={blog.title || "Blog post"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="bg-white p-6 relative z-20">
                  <h2 className="text-xl font-bold mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {blog.title}
                  </h2>

                  <p className="text-muted-foreground group-hover:text-gray-700 transition-colors min-h-[4.5rem] line-clamp-3">
                    {blog.des?.slice(0, 140) || "Read more about this topic..."}
                    {blog.des?.length > 140 ? "..." : ""}
                  </p>

                  <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-brand-blue/20 transition-colors">
                    <Link
                      href={`/blogs/${blog.id}`}
                      className="inline-flex items-center text-brand-blue font-medium hover:text-brand-red transition-colors"
                    >
                      Read More <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {/* Static blogs */}
            {STATIC_BLOGS.map((blog) => (
              <article
                key={blog.slug}
                className="group relative bg-white overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-[200px] w-full">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="bg-white p-6 relative z-20">
                  <h2 className="text-xl font-bold mb-2 group-hover:text-brand-blue transition-colors line-clamp-2">
                    {blog.title}
                  </h2>

                  <p className="text-muted-foreground group-hover:text-gray-700 transition-colors min-h-[4.5rem] line-clamp-3">
                    {blog.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-brand-blue/20 transition-colors">
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex items-center text-brand-blue font-medium hover:text-brand-red transition-colors"
                    >
                      Read More <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {dynamicBlogs.length === 0 && STATIC_BLOGS.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No blog posts available at the moment. Check back soon!
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
