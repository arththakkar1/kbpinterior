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
import { slugifyProjectTitle } from "@/lib/slug";

function normalizeProjectsPayload(data: unknown): unknown {
  if (!Array.isArray(data)) return data;
  const seen = new Set<string>();
  return data.map((entry, idx) => {
    if (!entry || typeof entry !== "object") return entry;
    const rec = entry as Record<string, unknown>;
    const rawSlug = typeof rec.slug === "string" ? rec.slug : "";
    const rawTitle = typeof rec.title === "string" ? rec.title : "";
    const base =
      slugifyProjectTitle(rawSlug) ||
      slugifyProjectTitle(rawTitle) ||
      `project-${idx + 1}`;
    let candidate = base;
    let suffix = 2;
    while (seen.has(candidate)) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }
    seen.add(candidate);
    return {
      ...rec,
      slug: candidate,
      title: rawTitle ? rawTitle.trim() : rec.title,
    };
  });
}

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

    const payload =
      body.key === "projects"
        ? normalizeProjectsPayload(body.data)
        : body.data;
    const saved = await upsertSiteSection(body.key, payload, token);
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
