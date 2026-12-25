"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { MediaLibraryEditor } from "@/components/admin/editors/GlobalEditors";

export default function AdminMediaPage() {
  const { notify } = useAdmin();
  return <MediaLibraryEditor onNotify={notify} />;
}
