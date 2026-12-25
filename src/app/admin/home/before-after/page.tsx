"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { BeforeAfterEditor } from "@/components/admin/editors/HomeEditors";

export default function AdminHomeBeforeAfterPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <BeforeAfterEditor
      items={sections.home_before_after}
      onChange={(v) => updateKey("home_before_after", v)}
    />
  );
}
