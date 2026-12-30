import { inquiryError } from "@/lib/inquiry-validation";
import { NextResponse } from "next/server";
import { createInquiryInPB, type InquiryFormType } from "@/lib/pb";

const VALID_FORM_TYPES = new Set<InquiryFormType>([
  "contact",
  "design",
  "turnkey",
  "visit",
  "kitchen",
]);

function clamp(val: unknown, max: number): string {
  return String(val ?? "").trim().slice(0, max);
}

function sanitizeDetails(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>).slice(0, 20)) {
    const key = clamp(k, 40);
    if (!key) continue;
    if (Array.isArray(v)) {
      out[key] = v.slice(0, 20).map((item) => clamp(item, 120));
    } else if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
      out[key] = typeof v === "string" ? v.trim().slice(0, 500) : v;
    }
  }
  return out;
}

// Short-lived, per-instance protection. Never retain contact information here.
const attempts = new Map<string, { count: number; until: number }>();

function overLimit(request: Request) {
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0];
  if (!ip) return false;
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.until > now) return ++entry.count > 5;
  if (attempts.size >= 4096) {
    for (const [key, item] of attempts) if (item.until <= now) attempts.delete(key);
    if (attempts.size >= 4096) return true;
  }
  attempts.set(ip, { count: 1, until: now + 60000 });
  return false;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const formType = String(body.formType ?? "") as InquiryFormType;

    if (!VALID_FORM_TYPES.has(formType)) {
      return NextResponse.json(
        { error: "Invalid form type" },
        { status: 400 }
      );
    }

    const name = clamp(body.name, 140);
    const email = clamp(body.email, 180);
    const phone = clamp(body.phone, 60);
    const city = clamp(body.city, 120);
    const subject = clamp(body.subject, 200);
    const message = clamp(body.message, 4000);
    const sourcePage = clamp(body.sourcePage, 200);

    const error = inquiryError(name, email, phone);
    if (error) return NextResponse.json({ error }, { status: 400 });
    if (overLimit(request)) {
      return NextResponse.json(
        { error: "Too many enquiries. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }

    const details = sanitizeDetails(body.details);

    const saved = await createInquiryInPB({
      formType,
      name,
      email,
      phone,
      city,
      subject,
      message,
      sourcePage,
      details,
    });

    if (!saved.id) throw new Error("Missing enquiry confirmation");
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("Save inquiry failed:", error);
    return NextResponse.json(
      { error: "Unable to submit your form right now. Please try again." },
      { status: 500 }
    );
  }
}
