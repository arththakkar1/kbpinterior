"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenDownloadsEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenDownloadsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenDownloadsEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
