import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  fetchAllSiteContent,
  upsertSiteSection,
  verifySuperuserToken,
} from "@/lib/pb";
import { CMS_DEFAULTS, mergeCmsWithDefaults } from "@/lib/cms-defaults";
import { invalidateCmsCache } from "@/lib/cms-cache";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const remote = await fetchAllSiteContent();
  return NextResponse.json({
    authenticated: true,
    sections: mergeCmsWithDefaults(remote),
  });
}

export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

    if (!token || !(await verifySuperuserToken(token))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { key?: string; data?: unknown };
    if (
      !body.key ||
      !Object.prototype.hasOwnProperty.call(CMS_DEFAULTS, body.key) ||
      body.data === undefined
    ) {
      return NextResponse.json(
        { error: "Invalid section key or missing data" },
        { status: 400 }
      );
    }

    const saved = await upsertSiteSection(body.key, body.data, token);
    invalidateCmsCache();
    return NextResponse.json({ ok: true, record: saved, revalidated: true });
  } catch (error) {
    console.error("Save CMS section failed:", error);
    return NextResponse.json(
      { error: "Failed to save section to PocketBase" },
      { status: 500 }
    );
  }
}
