"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutFounderEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutFounderPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutFounderEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
