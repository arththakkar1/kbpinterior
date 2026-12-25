import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  PB_API_URL,
  deleteInquiryFromPB,
  verifySuperuserToken,
  type InquiryRecord,
} from "@/lib/pb";

type BulkDeleteScope =
  | "before7d"
  | "before30d"
  | "before90d"
  | "beforeCustom"
  | "all";

const VALID_SCOPES = new Set<BulkDeleteScope>([
  "before7d",
  "before30d",
  "before90d",
  "beforeCustom",
  "all",
]);

const VALID_FORM_TYPES = new Set([
  "contact",
  "design",
  "turnkey",
  "visit",
  "kitchen",
]);
const VALID_STATUSES = new Set(["new", "contacted", "closed"]);

async function fetchAllMatchingInquiries(
  token: string,
  formType?: string,
  status?: string
): Promise<InquiryRecord[]> {
  const clauses: string[] = [];
  if (formType && VALID_FORM_TYPES.has(formType)) {
    clauses.push(`formType="${formType}"`);
  }
  if (status && VALID_STATUSES.has(status)) {
    clauses.push(`status="${status}"`);
  }

  const all: InquiryRecord[] = [];
  let page = 1;
  while (true) {
    const params = new URLSearchParams({
      perPage: "500",
      page: String(page),
      sort: "-submittedAt",
    });
    if (clauses.length > 0) {
      params.set("filter", clauses.join(" && "));
    }

    const res = await fetch(
      `${PB_API_URL}/collections/inquiries/records?${params.toString()}`,
      {
        headers: { Authorization: token },
        cache: "no-store",
      }
    );
    if (!res.ok) {
      throw new Error(await res.text());
    }
    const json = (await res.json()) as {
      items?: InquiryRecord[];
      totalPages?: number;
    };
    const items = json.items || [];
    all.push(...items);
    if (!json.totalPages || page >= json.totalPages || items.length === 0) {
      break;
    }
    page += 1;
  }
  return all;
}

export async function DELETE(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token || !(await verifySuperuserToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      scope?: string;
      beforeIso?: string;
      formType?: string;
      status?: string;
    };

    const scope = String(body.scope || "") as BulkDeleteScope;
    if (!VALID_SCOPES.has(scope)) {
      return NextResponse.json(
        { error: "Invalid delete range" },
        { status: 400 }
      );
    }

    let cutoffMs = NaN;
    if (scope !== "all") {
      if (body.beforeIso) {
        cutoffMs = Date.parse(body.beforeIso);
      } else if (scope === "before7d") {
        cutoffMs = Date.now() - 7 * 86400_000;
      } else if (scope === "before30d") {
        cutoffMs = Date.now() - 30 * 86400_000;
      } else if (scope === "before90d") {
        cutoffMs = Date.now() - 90 * 86400_000;
      }

      if (Number.isNaN(cutoffMs)) {
        return NextResponse.json(
          { error: "Please select a valid cutoff date" },
          { status: 400 }
        );
      }
    }

    const candidates = await fetchAllMatchingInquiries(
      token,
      body.formType && body.formType !== "all" ? body.formType : undefined,
      body.status && body.status !== "all" ? body.status : undefined
    );

    const targets =
      scope === "all"
        ? candidates
        : candidates.filter((item) => {
            const t = Date.parse(item.submittedAt || "");
            return !Number.isNaN(t) && t < cutoffMs;
          });

    let deletedCount = 0;
    let failedCount = 0;
    const BATCH = 15;
    for (let i = 0; i < targets.length; i += BATCH) {
      const slice = targets.slice(i, i + BATCH);
      const outcomes = await Promise.all(
        slice.map((rec) => deleteInquiryFromPB(rec.id, token).catch(() => false))
      );
      for (const ok of outcomes) {
        if (ok) deletedCount += 1;
        else failedCount += 1;
      }
    }

    return NextResponse.json({
      ok: true,
      deletedCount,
      failedCount,
    });
  } catch (error) {
    console.error("Bulk delete inquiries failed:", error);
    return NextResponse.json(
      { error: "Failed to delete inquiries" },
      { status: 500 }
    );
  }
}
