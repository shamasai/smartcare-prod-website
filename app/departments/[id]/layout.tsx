import type React from "react";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";
import { getSupabaseServer } from "@/lib/supabase-server";

/**
 * The department page is a client component, so its metadata is generated here
 * from the same Supabase row it renders — giving every department a title and
 * description of its own instead of the site-wide default.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const name = decodeURIComponent(id);

  let description = `${name} at ${SITE_NAME} — DHA-licensed care in Deira, Dubai. Book online or on WhatsApp.`;

  try {
    const supabase = getSupabaseServer();
    const { data } = await supabase
      .from("departments")
      .select("short_desc, desc")
      .eq("name", name)
      .maybeSingle();

    const copy = data?.short_desc || data?.desc;
    if (copy) description = String(copy).slice(0, 300);
  } catch (error) {
    console.warn(`Department metadata lookup failed for "${name}"`);
  }

  const canonical = `/departments/${encodeURIComponent(name)}`;

  return {
    title: name,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${name} | ${SITE_NAME}`,
      description,
      url: `${SITE_URL}${canonical}`,
      type: "website",
      images: OG_IMAGE,
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
