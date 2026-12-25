"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenMaterialsEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenMaterialsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenMaterialsEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
