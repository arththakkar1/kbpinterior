"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { ProjectsPageEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminProjectsHeroPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <ProjectsPageEditor
      data={sections.projects_page}
      onChange={(v) => updateKey("projects_page", v)}
    />
  );
}
