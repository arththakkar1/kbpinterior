"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { HomeTransitionEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeTransitionPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <HomeTransitionEditor
      data={sections.home_transition}
      onChange={(next) => updateKey("home_transition", next)}
    />
  );
}
