"use client";

import {
  BookOpen,
  Compass,
  Factory,
  Grid3X3,
  Handshake,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminAboutHubPage() {
  const { sections } = useAdmin();
  const about = sections.about_page;

  return (
    <HubPage
      eyebrow="About Page · 01 — 07"
      title="About Page Sections"
      description="Edit every section of /about individually — hero banner, heritage chapters, founder leadership pillars, 7 sectors, methodology stages, partner logos, and in-house manufacturing."
      liveHref="/about"
      items={[
        {
          href: "/admin/about/hero",
          num: "01",
          title: "Hero Section",
          desc: "Banner image, title, subtitle, contact bar & ledger metrics",
          icon: Sparkles,
          keys: ["about_page"],
          countLabel: `${about.hero.metrics?.length ?? 0} metrics`,
        },
        {
          href: "/admin/about/heritage",
          num: "02",
          title: "Heritage Chapters",
          desc: "Timeline chapters, years, narratives & archival imagery",
          icon: BookOpen,
          keys: ["about_page"],
          countLabel: `${about.chapters?.length ?? 0} chapters`,
        },
        {
          href: "/admin/about/founder",
          num: "03",
          title: "Leadership (2 Phases) & Pillars",
          desc: "Phase 01: Bansilal P. Pawar · Phase 02: Kishor & Rahul B. Pawar side by side + operating pillars",
          icon: UserCheck,
          keys: ["about_page"],
          countLabel: `${about.founder.pillars?.length ?? 0} pillars`,
        },
        {
          href: "/admin/about/sectors",
          num: "04",
          title: "7 Sectors Section",
          desc: "Sector cards covering residential, corporate, pharma, hospitality & more",
          icon: Grid3X3,
          keys: ["about_page"],
          countLabel: `${about.sectorsSection.cards?.length ?? 0} sectors`,
        },
        {
          href: "/admin/about/methodology",
          num: "05",
          title: "Methodology Stages",
          desc: "Execution methodology headline and stage-by-stage breakdown",
          icon: Compass,
          keys: ["about_page"],
          countLabel: `${about.methodology.stages?.length ?? 0} stages`,
        },
        {
          href: "/admin/about/trusted",
          num: "06",
          title: "Trusted By Leading Companies",
          desc: "Marquee section heading (partner logos are managed under Home → Clients)",
          icon: Handshake,
          keys: ["about_page"],
          countLabel: `${sections.home_clients.logos.length} logos`,
        },
        {
          href: "/admin/about/manufacturing",
          num: "07",
          title: "In-House Manufacturing",
          desc: "Workshop specs, factory locations, photos & closing CTA band",
          icon: Factory,
          keys: ["about_page"],
          countLabel: `${about.manufacturing.locations?.length ?? 0} units`,
        },
      ]}
    />
  );
}
