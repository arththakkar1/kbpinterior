"use client";

import { FileText, LayoutGrid, SlidersHorizontal } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminProjectsHubPage() {
  const { sections } = useAdmin();
  const byTab = sections.projects_page.beforeAfterByTab || {};
  const totalBa = Object.values(byTab).reduce(
    (sum, arr) => sum + (arr?.length ?? 0),
    0
  );

  return (
    <HubPage
      eyebrow="Projects Page · 01 — 03"
      title="Projects Page & Full Archive"
      description="Separate page copy, full project catalog, and per-tab Before & After sections so managing /projects stays fast and uncluttered."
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
          desc: "Every project on /projects and /projects/[slug], including multi-photo reorderable galleries",
          icon: LayoutGrid,
          keys: ["projects"],
          countLabel: `${sections.projects.length} projects`,
        },
        {
          href: "/admin/projects/before-after",
          num: "03",
          title: "Before & After (By Tab)",
          desc: "Separate Before & After comparisons for All Projects, Residential, Commercial, Hospitality, and Retail & Showroom tabs",
          icon: SlidersHorizontal,
          keys: ["projects_page"],
          countLabel: `${totalBa} comparisons`,
        },
      ]}
    />
  );
}
