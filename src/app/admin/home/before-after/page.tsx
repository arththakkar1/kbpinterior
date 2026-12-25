"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { BeforeAfterEditor } from "@/components/admin/editors/HomeEditors";
import { HomeBeforeAfterHeaderEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeBeforeAfterPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <div className="space-y-6">
      <HomeBeforeAfterHeaderEditor
        copy={sections.home_copy}
        onChange={(next) => updateKey("home_copy", next)}
      />
      <BeforeAfterEditor
        items={sections.home_before_after}
        onChange={(v) => updateKey("home_before_after", v)}
      />
    </div>
  );
}
