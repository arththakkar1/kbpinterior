"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { SongEditor } from "@/components/admin/editors/GlobalEditors";

export default function AdminGlobalSongPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <SongEditor
      data={sections.song}
      onChange={(v) => updateKey("song", v)}
    />
  );
}
