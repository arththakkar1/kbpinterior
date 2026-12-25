"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { AboutSectorsEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminAboutSectorsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <AboutSectorsEditor
      data={sections.about_page}
      onChange={(v) => updateKey("about_page", v)}
    />
  );
}
