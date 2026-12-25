"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { HomeHeroEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeHeroPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <HomeHeroEditor
      data={sections.home_hero}
      onChange={(next) => updateKey("home_hero", next)}
    />
  );
}
