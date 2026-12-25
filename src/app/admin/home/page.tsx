"use client";

import {
  BarChart3,
  ClipboardList,
  Compass,
  FolderKanban,
  Handshake,
  Layers,
  Megaphone,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminHomeHubPage() {
  const { sections } = useAdmin();

  return (
    <HubPage
      eyebrow="Home Page · 01 — 09"
      title="Manage Entire Home Page"
      description="Every section of the Home Page from Hero to Final Enquiry is editable below in exact visual order with add, edit, delete, duplicate, and reorder controls."
      liveHref="/"
      items={[
        {
          href: "/admin/home/hero",
          num: "01",
          title: "Hero Section",
          desc: `${sections.home_hero.line1} ${sections.home_hero.line2} · Copy, gate button & artwork`,
          icon: Sparkles,
          keys: ["home_hero"],
        },
        {
          href: "/admin/home/stats",
          num: "02",
          title: "Stats Band",
          desc: `${sections.home_stats.number}${sections.home_stats.suffix} · Counter & full-bleed courtyard banner`,
          icon: BarChart3,
          keys: ["home_stats"],
        },
        {
          href: "/admin/home/departments",
          num: "03",
          title: "Departments",
          desc: "Kicker label, horizontal showcase cards, scope deliverables, icons & gallery images",
          icon: Layers,
          keys: ["home_departments", "home_copy"],
          countLabel: `${sections.home_departments.length} items`,
        },
        {
          href: "/admin/home/selected-projects",
          num: "04",
          title: "Selected Projects Carousel",
          desc: "Section heading, CTA link & curated featured cards (quick-pick from Archive)",
          icon: FolderKanban,
          keys: ["home_selected_projects", "home_copy"],
          countLabel: `${sections.home_selected_projects.length} featured`,
        },
        {
          href: "/admin/home/transition",
          num: "05",
          title: "Interlude & Handoff",
          desc: "Full-bleed pavilion interlude banner & From Planning → To Final Handover panels",
          icon: Compass,
          keys: ["home_transition"],
        },
        {
          href: "/admin/home/before-after",
          num: "06",
          title: "Before & After",
          desc: "Header mark, headline, labels & interactive transformation photo comparisons",
          icon: SlidersHorizontal,
          keys: ["home_before_after", "home_copy"],
          countLabel: `${sections.home_before_after.length} pairs`,
        },
        {
          href: "/admin/home/turnkey",
          num: "07",
          title: "Turnkey Scope (01–06)",
          desc: "Heading, lead, brief button & editable disciplines ledger with deliverables",
          icon: ClipboardList,
          keys: ["home_turnkey"],
          countLabel: `${sections.home_turnkey.disciplines.length} disciplines`,
        },
        {
          href: "/admin/home/clients",
          num: "08",
          title: "Client Partnerships & Logos",
          desc: "Sector highlight cards & the infinite client logo marquee",
          icon: Handshake,
          keys: ["home_clients"],
          countLabel: `${sections.home_clients.logos.length} logos`,
        },
        {
          href: "/admin/home/enquiry",
          num: "09",
          title: "Final Enquiry Band",
          desc: "Closing headline, background photo, CTA button & bottom caption",
          icon: Megaphone,
          keys: ["home_enquiry"],
        },
      ]}
    />
  );
}
