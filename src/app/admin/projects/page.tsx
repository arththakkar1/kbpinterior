"use client";

import { FileText, LayoutGrid } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminProjectsHubPage() {
  const { sections } = useAdmin();

  return (
    <HubPage
      eyebrow="Projects Page · 01 — 02"
      title="Projects Page & Full Archive"
      description="Separate page copy from the project catalog so adding case studies, bento plates, and sector filters stays fast and uncluttered."
      liveHref="/projects"
      items={[
        {
          href: "/admin/projects/hero",
          num: "01",
          title: "Hero, Metrics & Page Copy",
          desc: "Banner image, headlines, ledger metrics, before/after headings & closing band",
          icon: FileText,
          keys: ["projects_page"],
          countLabel: `${sections.projects_page.hero.metrics?.length ?? 0} metrics`,
        },
        {
          href: "/admin/projects/archive",
          num: "02",
          title: "Full Projects Archive Catalog",
          desc: "Every project on /projects and /projects/[slug], including full bento gallery plates",
          icon: LayoutGrid,
          keys: ["projects"],
          countLabel: `${sections.projects.length} projects`,
        },
      ]}
    />
  );
}
