"use client";

import {
  BookOpen,
  Download,
  LayoutGrid,
  MessageSquare,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminModularKitchenHubPage() {
  const { sections } = useAdmin();
  const k = sections.modular_kitchen_page;

  return (
    <HubPage
      eyebrow="Modular Furniture · 01 — 07"
      title="Modular Furniture CMS"
      description="Manage every section of the Modular Furniture experience — hero banner, philosophy tabs, layout collections & plates, materials & swatches, services, brochures, and studio footer."
      liveHref="/kbp-modular-kitchen"
      items={[
        {
          href: "/admin/modular-kitchen/hero",
          num: "01",
          title: "Hero Section",
          desc: "Banner image, eyebrow, display headline & CTA buttons",
          icon: Sparkles,
          keys: ["modular_kitchen_page"],
        },
        {
          href: "/admin/modular-kitchen/philosophy",
          num: "02",
          title: "Design Philosophy Tabs",
          desc: "Interactive philosophy tabs with imagery, highlights & add/delete/reorder",
          icon: BookOpen,
          keys: ["modular_kitchen_page"],
          countLabel: `${k.philosophyTabs?.length ?? 0} tabs`,
        },
        {
          href: "/admin/modular-kitchen/collections",
          num: "03",
          title: "Kitchen Collections & Plates",
          desc: "Layouts (Island, L-Shape, U-Shape, G-Shape, Parallel), specs & galleries",
          icon: LayoutGrid,
          keys: ["modular_kitchen_page"],
          countLabel: `${k.collections?.length ?? 0} systems`,
        },
        {
          href: "/admin/modular-kitchen/materials",
          num: "04",
          title: "Materials & Finishes",
          desc: "Swatch palette, grain notes, resistance details & ordering",
          icon: Palette,
          keys: ["modular_kitchen_page"],
          countLabel: `${k.materials?.length ?? 0} swatches`,
        },
        {
          href: "/admin/modular-kitchen/services",
          num: "05",
          title: "Services & Capabilities",
          desc: "Section headings & modular furniture fabrication/installation services",
          icon: Wrench,
          keys: ["modular_kitchen_page"],
          countLabel: `${k.services?.length ?? 0} services`,
        },
        {
          href: "/admin/modular-kitchen/downloads",
          num: "06",
          title: "Downloads & Brochures",
          desc: "Catalogue section headings & downloadable brochure PDFs",
          icon: Download,
          keys: ["modular_kitchen_page"],
          countLabel: `${k.downloads?.length ?? 0} docs`,
        },
        {
          href: "/admin/modular-kitchen/consultation",
          num: "07",
          title: "Consultation & Showroom Footer",
          desc: "Contact details, project types, layout preferences & showroom info",
          icon: MessageSquare,
          keys: ["modular_kitchen_page"],
        },
      ]}
    />
  );
}
