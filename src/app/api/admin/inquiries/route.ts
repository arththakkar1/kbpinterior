import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  listInquiriesFromPB,
  verifySuperuserToken,
} from "@/lib/pb";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const formType = url.searchParams.get("formType") || undefined;
    const status = url.searchParams.get("status") || undefined;
    const items = await listInquiriesFromPB(token, { formType, status });
    return NextResponse.json(
      { items },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("List inquiries failed:", error);
    return NextResponse.json(
      { error: "Failed to load form submissions" },
      { status: 500 }
    );
  }
}
