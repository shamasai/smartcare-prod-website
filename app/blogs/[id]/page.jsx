import Image from "next/image";
import { notFound } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase-server";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const revalidate = 3600; // ISR - revalidate every hour

export async function generateMetadata({ params }) {
  const { id } = await params;
  const supabase = getSupabaseServer();

  const { data: blog } = await supabase
    .from("blogs")
    .select("title, des, img")
    .eq("id", id)
    .single();

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  const description = blog.des ? blog.des.slice(0, 155).trim() + "..." : "";

  return {
    title: blog.title,
    description,
    alternates: {
      canonical: `${SITE_URL}/blogs/${id}`,
    },
    openGraph: {
      title: blog.title,
      description,
      url: `${SITE_URL}/blogs/${id}`,
      type: "article",
      images: blog.img
        ? [
            {
              url: blog.img,
              alt: blog.title,
            },
          ]
        : [],
    },
  };
}

export async function generateStaticParams() {
  try {
    const supabase = getSupabaseServer();
    const { data: blogs } = await supabase.from("blogs").select("id");

    if (!blogs) return [];

    return blogs.map((blog) => ({
      id: blog.id,
    }));
  } catch (error) {
    console.error("generateStaticParams failed:", error);
    return [];
  }
}

export default async function BlogDetail({ params }) {
  const { id } = await params;
  const supabase = getSupabaseServer();

  const { data: blogDetail, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !blogDetail) {
    notFound();
  }

  // BlogPosting JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blogDetail.title,
    image: blogDetail.img || undefined,
    datePublished: blogDetail.created_at,
    dateModified: blogDetail.updated_at || blogDetail.created_at,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#clinic`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/smartcare_logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blogs/${id}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-[7vw] mt-[50px] mb-20">
        <h1 className="text-[36px] md:text-[44px] font-[600] leading-tight">
          {blogDetail?.title}
        </h1>

        {blogDetail?.img && (
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] mt-[24px] w-full rounded-[12px] overflow-hidden shadow-xl">
            <Image
              src={blogDetail.img}
              alt={blogDetail.title || "Blog image"}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 80vw"
            />
          </div>
        )}

        <div className="my-[40px] md:my-[80px] lg:my-[120px]">
          <p className="text-[20px] md:text-[24px] leading-[38px] md:leading-[44px] whitespace-pre-line">
            {blogDetail?.des}
          </p>
        </div>
      </div>
    </>
  );
}
