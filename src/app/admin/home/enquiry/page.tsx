"use client";

import { useAdmin } from "@/components/admin/AdminContext";
import { HomeEnquiryEditor } from "@/components/admin/editors/HomeFullEditors";

export default function AdminHomeEnquiryPage() {
  const { sections, updateKey } = useAdmin();
  return (
    <HomeEnquiryEditor
      data={sections.home_enquiry}
      onChange={(next) => updateKey("home_enquiry", next)}
    />
  );
}
