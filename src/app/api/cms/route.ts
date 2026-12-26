import { NextResponse } from "next/server";
import { mergeCmsWithDefaults } from "@/lib/cms-defaults";
import { CMS_CACHE_TTL_SECONDS, getCachedCmsData } from "@/lib/cms-cache";

export async function GET() {
  try {
    const data = await getCachedCmsData();
    return NextResponse.json(data, {
      headers: {
        // Server caches for 1 hour (purged instantly on admin save/reset/clear);
        // browsers revalidate with the server so updates show up immediately everywhere.
        "Cache-Control": "public, max-age=0, must-revalidate",
        "X-CMS-Cache-TTL": String(CMS_CACHE_TTL_SECONDS),
      },
    });
  } catch (error) {
    console.error("Failed to load cached CMS content:", error);
    return NextResponse.json(mergeCmsWithDefaults({}), {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  }
}
