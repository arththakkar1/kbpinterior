"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { ProjectsBeforeAfterEditor } from "@/components/admin/editors/ProjectsBeforeAfterEditor";

export default function AdminProjectsBeforeAfterPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <ProjectsBeforeAfterEditor
      data={sections.projects_page}
      onChange={(v) => updateKey("projects_page", v)}
    />
  );
}
