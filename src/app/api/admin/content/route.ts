import { revision, withSectionLock, SaveBusy } from "@/lib/cms-revisions.server";
import { loadAdminContent, saveWithRollback } from "@/lib/cms-history.server";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  verifySuperuserToken,
} from "@/lib/pb";
import { CMS_DEFAULTS, type CmsSectionKey } from "@/lib/cms-defaults";
import { invalidateCmsCache } from "@/lib/cms-cache";
import { projectUrlError } from "@/lib/slug";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const { sections, history } = await loadAdminContent(token);
    const revisions = Object.fromEntries(Object.entries(sections).map(([key, value]) => [key, revision(value)]));
    return NextResponse.json({ authenticated: true, sections, history, revisions, draftScope: revision(token) }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Could not load saved content and rollback history" }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

    if (!token || !(await verifySuperuserToken(token))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as { key?: CmsSectionKey; data?: unknown; batch?: string; revision?: string };
    if (
      typeof body.key !== "string" ||
      !Object.prototype.hasOwnProperty.call(CMS_DEFAULTS, body.key) ||
      body.data == null
    ) {
      return NextResponse.json(
        { error: "Invalid section key or missing data" },
        { status: 400 }
      );
    }

    const payload = body.data;
    if (body.key === "projects") {
      const error = Array.isArray(payload) ? projectUrlError(payload) : "Expected a project list.";
      if (error) return NextResponse.json({ error }, { status: 400 });
      if (Array.isArray(payload) && payload.some(p => p.floorAreaSqFt != null &&
        p.floorAreaSqFt !== "" && (!/^\d+(?:\.\d+)?$/.test(p.floorAreaSqFt) ||
          !Number.isFinite(Number(p.floorAreaSqFt)) || Number(p.floorAreaSqFt) <= 0))) {
        return NextResponse.json({ error: "Floor area must be positive or blank." }, { status: 400 });
      }
    }
    const batch = typeof body.batch === "string" && /^[a-z0-9-]{10,64}$/i.test(body.batch)
      ? body.batch : crypto.randomUUID();
    const { key, revision: expected } = body;
    if (typeof expected !== "string" || !expected) {
      return NextResponse.json({ error: "Reload the editor before saving." }, { status: 428 });
    }
    const saved = await withSectionLock(key, token, () => saveWithRollback(key, payload, token, batch, expected));
    if ("conflict" in saved) {
      return NextResponse.json({ ...saved, error: "This section changed in another tab. Review both versions." }, { status: 409 });
    }
    invalidateCmsCache();
    return NextResponse.json({ ok: true, ...saved, revalidated: true });
  } catch (error) {
    if (error instanceof SaveBusy) {
      return NextResponse.json({ error: "Another save is in progress. Your edits are safe. Try again shortly." }, { status: 409 });
    }
    console.error("Save CMS section failed:", error);
    return NextResponse.json(
      { error: "Failed to save section to PocketBase" },
      { status: 500 }
    );
  }
}
