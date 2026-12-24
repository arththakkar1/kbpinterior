import { NextResponse } from "next/server";
import { fetchAllSiteContent } from "@/lib/pb";
import { mergeCmsWithDefaults } from "@/lib/cms-defaults";

export async function GET() {
  const remote = await fetchAllSiteContent();
  return NextResponse.json(mergeCmsWithDefaults(remote), {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
