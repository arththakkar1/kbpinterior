"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutMethodologyEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutMethodologyPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutMethodologyEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
