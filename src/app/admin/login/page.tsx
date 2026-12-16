import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In | KBP Interior",
  description: "Sign in to access the KBP Interior Studio CMS.",
};

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
