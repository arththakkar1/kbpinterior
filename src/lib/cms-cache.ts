import {
  cacheLife,
  cacheTag,
  revalidatePath,
  revalidateTag,
} from "next/cache";
import { mergeCmsWithDefaults, type CmsData } from "@/lib/cms-defaults";
import { fetchAllSiteContentForCache } from "@/lib/pb";

export const CMS_CACHE_TAG = "kbp-cms-content";
export const CMS_CACHE_TTL_SECONDS = 3600; // 1 hour

export async function getCachedCmsData(): Promise<CmsData> {
  "use cache";
  // Preset "hours": stale 5m, revalidate 1h, expire 1d
  cacheLife("hours");
  cacheTag(CMS_CACHE_TAG);
  const remote = await fetchAllSiteContentForCache();
  return mergeCmsWithDefaults(remote);
}

export function invalidateCmsCache() {
  // Immediately expire cached CMS entries across all routes (no stale serve)
  revalidateTag(CMS_CACHE_TAG, { expire: 0 });
  revalidatePath("/api/cms");
  revalidatePath("/", "layout");
}
