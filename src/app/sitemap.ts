import type { MetadataRoute } from "next";
import { getCachedCmsData } from "@/lib/cms-cache";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, home_departments } = await getCachedCmsData();
  return [
    "/", "/about", "/projects", "/kbp-modular-kitchen", "/contact",
    ...home_departments.map(({ id }) => "/services/" + encodeURIComponent(id)),
    ...projects.map(({ slug }) => "/projects/" + encodeURIComponent(slug)),
  ].map((path) => ({ url: siteUrl + path }));
}
