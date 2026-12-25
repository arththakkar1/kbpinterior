"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { HomeTurnkeyEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeTurnkeyPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <HomeTurnkeyEditor
      data={sections.home_turnkey}
      onChange={(next) => updateKey("home_turnkey", next)}
    />
  );
}
