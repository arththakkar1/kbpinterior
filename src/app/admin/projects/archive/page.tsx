"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { ProjectsCatalogEditor } from "@/components/admin/editors/HomeEditors";

export default function AdminProjectsArchivePage() {
  const { sections, updateKey } = useAdmin();
  return (
    <ProjectsCatalogEditor
      catalog={sections.projects}
      onChangeCatalog={(v) => updateKey("projects", v)}
    />
  );
}
