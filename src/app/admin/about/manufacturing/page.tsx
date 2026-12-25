"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutManufacturingEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutManufacturingPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutManufacturingEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
