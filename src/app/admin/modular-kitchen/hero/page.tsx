"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenHeroEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenHeroPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenHeroEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
