"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutTrustedEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutTrustedPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutTrustedEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
