"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { DepartmentsEditor } from "@/components/admin/editors/HomeEditors";

export default function AdminHomeDepartmentsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <DepartmentsEditor
      items={sections.home_departments}
      onChange={(v) => updateKey("home_departments", v)}
    />
  );
}
