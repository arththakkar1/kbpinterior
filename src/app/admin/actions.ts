"use server";

import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";
import type { AdminCmsState } from "@/lib/admin-cms-data";
import { deleteCmsState, writeCmsState } from "@/lib/cms-store";

async function requireAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifyAdminSessionToken(token);
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function publishCmsAction(
  nextState: AdminCmsState
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
    await writeCmsState(nextState);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to publish",
    };
  }
}

export async function resetCmsAction(): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
    await deleteCmsState();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to reset",
    };
  }
}
