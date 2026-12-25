"use client";

import {
  BarChart3,
  FolderKanban,
  Handshake,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminHomeHubPage() {
  const { sections } = useAdmin();

  return (
    <HubPage
      eyebrow="Home Page · 01 — 05"
      title="Manage Home Page Sections"
      description="Each section below opens its own dedicated editor with full add, edit, delete, duplicate, and reorder controls."
      liveHref="/"
      items={[
        {
          href: "/admin/home/stats",
          num: "01",
          title: "Stats Band",
          desc: `${sections.home_stats.number}${sections.home_stats.suffix} · Counter & full-bleed courtyard banner`,
          icon: BarChart3,
          keys: ["home_stats"],
        },
        {
          href: "/admin/home/departments",
          num: "02",
          title: "Departments",
          desc: "Horizontal showcase cards, scope deliverables, icons & gallery images",
          icon: Layers,
          keys: ["home_departments"],
          countLabel: `${sections.home_departments.length} items`,
        },
        {
          href: "/admin/home/selected-projects",
          num: "03",
          title: "Selected Projects Carousel",
          desc: "Curated featured cards on the Home Page showcase (quick-pick from Archive)",
          icon: FolderKanban,
          keys: ["home_selected_projects"],
          countLabel: `${sections.home_selected_projects.length} featured`,
        },
        {
          href: "/admin/home/before-after",
          num: "04",
          title: "Before & After",
          desc: "Interactive transformation comparisons with before/after photography",
          icon: SlidersHorizontal,
          keys: ["home_before_after"],
          countLabel: `${sections.home_before_after.length} pairs`,
        },
        {
          href: "/admin/home/clients",
          num: "05",
          title: "Client Partnerships & Logos",
          desc: "Sector highlight cards & the infinite client logo marquee",
          icon: Handshake,
          keys: ["home_clients"],
          countLabel: `${sections.home_clients.logos.length} logos`,
        },
      ]}
    />
  );
}
