"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { SiteNavigationEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminGlobalNavigationPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <SiteNavigationEditor
      data={sections.site_navigation}
      onChange={(next) => updateKey("site_navigation", next)}
    />
  );
}
