import { NextResponse } from "next/server";
import { readCmsState } from "@/lib/cms-store";

export async function GET() {
  const data = await readCmsState();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, must-revalidate",
    },
  });
}
