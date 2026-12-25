"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { ContactPageEditor } from "@/components/admin/editors/PagesEditors";

export default function AdminContactPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <ContactPageEditor
      data={sections.contact_page}
      onChange={(v) => updateKey("contact_page", v)}
    />
  );
}
