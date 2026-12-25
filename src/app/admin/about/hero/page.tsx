"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutHeroEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutHeroPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutHeroEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
