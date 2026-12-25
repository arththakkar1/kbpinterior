"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenCollectionsEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenCollectionsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenCollectionsEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
