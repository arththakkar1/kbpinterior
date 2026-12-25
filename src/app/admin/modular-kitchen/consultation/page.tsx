"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { KitchenConsultationEditor } from "@/components/admin/editors/KitchenEditor";

export default function AdminKitchenConsultationPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <KitchenConsultationEditor
      data={sections.modular_kitchen_page}
      onChange={(v) => updateKey("modular_kitchen_page", v)}
    />
  );
}
