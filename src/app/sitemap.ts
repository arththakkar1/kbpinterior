import type { MetadataRoute } from "next";
import { getCachedCmsData } from "@/lib/cms-cache";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getCachedCmsData();
  return [
    "/", "/about", "/projects", "/kbp-modular-kitchen", "/contact",
    ...projects.map(({ slug }) => "/projects/" + encodeURIComponent(slug)),
  ].map((path) => ({ url: siteUrl + path }));
}
