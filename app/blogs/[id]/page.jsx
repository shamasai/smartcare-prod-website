"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import supabase from "../../../SupabaseConfig";
import { useParams } from "next/navigation";

export default function BlogDetail() {
  const params = useParams();
  const { id } = params;

  const [blogDetail, setBlogDetail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBlogDetail = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching blog:", error);
        setError("Failed to load blog post. Please try again later.");
        return;
      }

      setBlogDetail(data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while loading the blog.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchBlogDetail();
    }
  }, [id]);

  // ────────────────────────────────────────────────
  // Loading UI
  // ────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="mx-[7vw] mt-[80px] min-h-[70vh] flex flex-col items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 border-4 border-t-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-gray-600 text-lg font-medium">Loading blog post...</p>
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────
  // Error UI
  // ────────────────────────────────────────────────
  if (error || !blogDetail) {
    return (
      <div className="mx-[7vw] mt-[80px] min-h-[70vh] flex flex-col items-center justify-center text-center">
        <div className="max-w-md">
          <h2 className="text-2xl font-semibold text-red-600 mb-4">Oops!</h2>
          <p className="text-gray-700 mb-6">{error || "Blog post not found."}</p>
          <button
            onClick={fetchBlogDetail}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────
  // Main Content
  // ────────────────────────────────────────────────
  return (
    <div className="mx-[7vw] mt-[50px] mb-20">
      <h2 className="text-[36px] md:text-[44px] font-[600] leading-tight">
        {blogDetail?.title}
      </h2>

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
        {/* <div 
          className="prose prose-lg md:prose-xl max-w-none text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: blogDetail?.des || "" }}
        /> */}
        
          {/* If your `des` field contains plain text (not HTML), use this instead: */}
          <p className="text-[20px] md:text-[24px] leading-[38px] md:leading-[44px] whitespace-pre-line">
            {blogDetail?.des}
          </p>
       
      </div>
    </div>
  );
}