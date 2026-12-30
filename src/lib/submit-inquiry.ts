import { APP_API } from "@/lib/app-api";
import type { CreateInquiryInput } from "./pb";

export async function submitInquiry(
  payload: CreateInquiryInput
): Promise<{ ok: boolean; id?: string }> {
  const sourcePage =
    payload.sourcePage ||
    (typeof window !== "undefined" ? window.location.pathname : "");

  const res = await fetch(`${APP_API}/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, sourcePage }),
  });

  const text = await res.text();
  let json: { ok?: boolean; id?: string; error?: string } = {};
  try {
    json = JSON.parse(text) as { ok?: boolean; id?: string; error?: string };
  } catch {
    throw new Error("Could not save your submission. Please try again.");
  }

  if (!res.ok || json.ok !== true || !json.id) {
    throw new Error(
      json.error || "Could not save your submission. Please try again."
    );
  }

  return { ok: true, id: json.id };
}
