"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { FooterContactEditor } from "@/components/admin/editors/GlobalEditors";

export default function AdminGlobalFooterPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <FooterContactEditor
      data={sections.footer_contact}
      onChange={(v) => updateKey("footer_contact", v)}
    />
  );
}
