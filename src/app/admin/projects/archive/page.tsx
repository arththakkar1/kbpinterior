"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { ProjectsCatalogEditor } from "@/components/admin/editors/HomeEditors";
import type { ProjectRecord } from "@/lib/site-data";

export default function AdminProjectsArchivePage() {
  const { sections, updateKey, updateMany } = useAdmin();

  const handleRenameProject = (oldSlug: string, updated: ProjectRecord) => {
    updateMany((prev) => {
      const hasMatch = prev.home_selected_projects.some(
        (item) => item.slug === oldSlug
      );
      if (!hasMatch) return {};
      return {
        home_selected_projects: prev.home_selected_projects.map((item) =>
          item.slug === oldSlug
            ? {
                ...item,
                slug: updated.slug,
                name: updated.title,
                href: `/projects/${updated.slug}`,
                image: updated.coverImage || item.image,
                mobileImage: updated.coverImageMobile || "",
                mobileAspect: updated.coverImageMobileAspect,
                alt: updated.coverAlt || updated.title,
              }
            : item
        ),
      };
    });
  };

  return (
    <ProjectsCatalogEditor
      catalog={sections.projects}
      onChangeCatalog={(v) => updateKey("projects", v)}
      onRenameProject={handleRenameProject}
    />
  );
}
