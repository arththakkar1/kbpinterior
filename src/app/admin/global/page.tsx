"use client";

import { FileText, Music } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { HubPage } from "@/components/admin/HubPage";

export default function AdminGlobalHubPage() {
  const { sections } = useAdmin();

  return (
    <HubPage
      eyebrow="Site-Wide Settings"
      title="Global Audio & Footer"
      description="Configure background soundtrack playback and shared footer contact details used across every page of the website."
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
      ]}
    />
  );
}
