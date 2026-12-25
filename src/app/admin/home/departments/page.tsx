"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { DepartmentsEditor } from "@/components/admin/editors/HomeEditors";
import { HomeDepartmentsHeaderEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeDepartmentsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <div className="space-y-6">
      <HomeDepartmentsHeaderEditor
        copy={sections.home_copy}
        onChange={(next) => updateKey("home_copy", next)}
      />
      <DepartmentsEditor
        items={sections.home_departments}
        onChange={(v) => updateKey("home_departments", v)}
      />
    </div>
  );
}
