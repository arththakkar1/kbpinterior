"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutHeritageEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutHeritagePage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutHeritageEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
