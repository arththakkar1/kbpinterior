"use client";

import { FileText, Music, Navigation } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminGlobalHubPage() {
  const { sections } = useAdmin();

  return (
    <HubPage
      eyebrow="Site-Wide Settings · 01 — 03"
      title="Global Audio, Footer & Branding"
      description="Configure background soundtrack playback, shared footer contact details, header logos, full-screen menu links, footer columns, and enquiry modal copy used across every page."
      liveHref="/"
      items={[
        {
          href: "/admin/global/song",
          num: "01",
          title: "Background Audio",
          desc: `${sections.song.title} · ${sections.song.artist} (${sections.song.enabled ? "Enabled" : "Disabled"})`,
          icon: Music,
          keys: ["song"],
          countLabel: sections.song.enabled ? "Active" : "Muted",
        },
        {
          href: "/admin/global/footer",
          num: "02",
          title: "Footer & Contact Details",
          desc: `${sections.footer_contact.email} · ${sections.footer_contact.phone}`,
          icon: FileText,
          keys: ["footer_contact"],
          countLabel: sections.footer_contact.studioName,
        },
        {
          href: "/admin/global/navigation",
          num: "03",
          title: "Header, Menu & Branding",
          desc: `${sections.site_navigation.brandText} · Logos, menu items, enquiry modal & footer link columns`,
          icon: Navigation,
          keys: ["site_navigation"],
          countLabel: `${sections.site_navigation.menuLinks.length} menu links`,
        },
      ]}
    />
  );
}
