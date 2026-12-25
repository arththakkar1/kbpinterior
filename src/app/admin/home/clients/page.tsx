"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { ClientsEditor } from "@/components/admin/editors/HomeEditors";

export default function AdminHomeClientsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <ClientsEditor
      data={sections.home_clients}
      onChange={(v) => updateKey("home_clients", v)}
    />
  );
}
