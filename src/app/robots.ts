import { APP_API } from "@/lib/app-api";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", `${APP_API}/`] },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
