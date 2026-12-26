import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifySuperuserToken } from "@/lib/pb";
import { invalidateCmsCache } from "@/lib/cms-cache";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  invalidateCmsCache();
  return NextResponse.json({
    ok: true,
    revalidated: true,
    revalidatedAt: new Date().toISOString(),
  });
}
