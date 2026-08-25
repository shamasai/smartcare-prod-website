import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/**
 * Replaces the old static app/robots.txt, which hardcoded the sitemap URL.
 * Going through getSiteUrl() means the line points at whatever origin the
 * deployment actually serves — the .vercel.app host today, the custom domain
 * the moment NEXT_PUBLIC_SITE_URL is set.
 */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Transient, personal or post-conversion — nothing a search result
        // should ever land on.
        disallow: [
          "/login",
          "/account",
          "/otp_verify/",
          "/payment/",
          "/appointments/verify",
          "/appointments/confirmation/",
          "/api/",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
