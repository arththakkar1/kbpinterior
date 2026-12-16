import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";
import { AdminClient } from "@/components/admin/AdminClient";

export const metadata: Metadata = {
  title: "Studio CMS & Live Preview | KBP Interior",
  description:
    "Manage and preview every section across Home, About, Projects, and Contact pages.",
};

async function AuthenticatedAdminGate() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const session = await verifyAdminSessionToken(token);

  if (!session) {
    redirect("/admin/login");
  }

  return <AdminClient username={session.user} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100svh",
            background: "#121110",
            color: "#f5f2ec",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--mono)",
            fontSize: "0.75rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          Verifying session...
        </div>
      }
    >
      <AuthenticatedAdminGate />
    </Suspense>
  );
}
