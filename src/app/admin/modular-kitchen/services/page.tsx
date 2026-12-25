"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenServicesEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenServicesPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenServicesEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
