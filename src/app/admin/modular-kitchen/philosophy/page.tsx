"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenPhilosophyEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenPhilosophyPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenPhilosophyEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
