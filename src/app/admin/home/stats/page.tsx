"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { HomeStatsEditor } from "@/components/admin/editors/HomeEditors";

export default function AdminHomeStatsPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <HomeStatsEditor
      data={sections.home_stats}
      onChange={(v) => updateKey("home_stats", v)}
    />
  );
}
