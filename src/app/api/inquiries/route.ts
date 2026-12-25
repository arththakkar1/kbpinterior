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

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email && !phone) {
      return NextResponse.json(
        { error: "Please provide a phone number or email address." },
        { status: 400 }
      );
    }

    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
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

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("Save inquiry failed:", error);
    return NextResponse.json(
      { error: "Unable to submit your form right now. Please try again." },
      { status: 500 }
    );
  }
}
