"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  ChefHat,
  ClipboardList,
  Compass,
  FolderKanban,
  Globe,
  Handshake,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutGrid,
  Megaphone,
  Phone,
  Save,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { CmsSectionKey } from "@/lib/cms-defaults";
import { useAdmin } from "@/components/admin/AdminContext";

interface OverviewCard {
  href: string;
  title: string;
  desc: string;
  routeHint: string;
  icon: React.ComponentType<{ className?: string }>;
  keys?: CmsSectionKey[];
}

export default function AdminOverviewPage() {
  const { sections, dirtyKeys, saving, saveKeys, newInquiriesCount } = useAdmin();
  const allDirty = Array.from(dirtyKeys);

  const stats = [
    { label: "New Inquiries", value: newInquiriesCount, href: "/admin/inquiries" },
    { label: "Departments", value: sections.home_departments.length, href: "/admin/home/departments" },
    { label: "Archive Projects", value: sections.projects.length, href: "/admin/projects/archive" },
    { label: "Client Logos", value: sections.home_clients.logos.length, href: "/admin/home/clients" },
  ];

  const groups: { title: string; items: OverviewCard[] }[] = [
    {
      title: "Home Page Sections (01 — 09)",
      items: [
        {
          href: "/admin/home/hero",
          routeHint: "/admin/home/hero",
          title: "01 · Hero Section",
          desc: `${sections.home_hero.line1} ${sections.home_hero.line2}`,
          icon: Sparkles,
          keys: ["home_hero"],
        },
        {
          href: "/admin/home/stats",
          routeHint: "/admin/home/stats",
          title: "02 · Stats Band",
          desc: `${sections.home_stats.number}${sections.home_stats.suffix} · Banner & counter copy`,
          icon: BarChart3,
          keys: ["home_stats"],
        },
        {
          href: "/admin/home/departments",
          routeHint: "/admin/home/departments",
          title: "03 · Departments",
          desc: `${sections.home_departments.length} departments · Add, edit, delete & gallery`,
          icon: Layers,
          keys: ["home_departments", "home_copy"],
        },
        {
          href: "/admin/home/selected-projects",
          routeHint: "/admin/home/selected-projects",
          title: "04 · Selected Projects",
          desc: `${sections.home_selected_projects.length} featured carousel cards & heading`,
          icon: FolderKanban,
          keys: ["home_selected_projects", "home_copy"],
        },
        {
          href: "/admin/home/transition",
          routeHint: "/admin/home/transition",
          title: "05 · Interlude & Handoff",
          desc: `${sections.home_transition.fromLine} → ${sections.home_transition.toLine}`,
          icon: Compass,
          keys: ["home_transition"],
        },
        {
          href: "/admin/home/before-after",
          routeHint: "/admin/home/before-after",
          title: "06 · Before & After",
          desc: `${sections.home_before_after.length} transformation pairs & header copy`,
          icon: SlidersHorizontal,
          keys: ["home_before_after", "home_copy"],
        },
        {
          href: "/admin/home/turnkey",
          routeHint: "/admin/home/turnkey",
          title: "07 · Turnkey Scope",
          desc: `${sections.home_turnkey.disciplines.length} disciplines · Full CRUD ledger`,
          icon: ClipboardList,
          keys: ["home_turnkey"],
        },
        {
          href: "/admin/home/clients",
          routeHint: "/admin/home/clients",
          title: "08 · Client Partnerships",
          desc: `${sections.home_clients.sectors.length} sectors · ${sections.home_clients.logos.length} logos`,
          icon: Handshake,
          keys: ["home_clients"],
        },
        {
          href: "/admin/home/enquiry",
          routeHint: "/admin/home/enquiry",
          title: "09 · Final Enquiry Band",
          desc: `${sections.home_enquiry.headline} · Photo & CTA`,
          icon: Megaphone,
          keys: ["home_enquiry"],
        },
      ],
    },
    {
      title: "Page Hubs & Global Settings",
      items: [
        {
          href: "/admin/global",
          routeHint: "/admin/global/*",
          title: "Global (Song, Footer & Nav)",
          desc: `Track: ${sections.song.title} · Logos, Menu & ${sections.footer_contact.email}`,
          icon: Globe,
          keys: ["song", "footer_contact", "site_navigation"],
        },
        {
          href: "/admin/about",
          routeHint: "/admin/about/*",
          title: "About Page (7 Sections)",
          desc: `${sections.about_page.chapters?.length ?? 0} chapters · ${sections.about_page.founder.pillars?.length ?? 0} pillars · ${sections.about_page.sectorsSection.cards?.length ?? 0} sectors`,
          icon: Building2,
          keys: ["about_page"],
        },
        {
          href: "/admin/projects",
          routeHint: "/admin/projects/*",
          title: "Projects Page & Archive",
          desc: `Hero copy + ${sections.projects.length} full catalog case studies`,
          icon: LayoutGrid,
          keys: ["projects_page", "projects"],
        },
        {
          href: "/admin/modular-kitchen",
          routeHint: "/admin/modular-kitchen/*",
          title: "Modular Furniture (7 Sections)",
          desc: `${sections.modular_kitchen_page.collections.length} layouts · ${sections.modular_kitchen_page.materials.length} swatches · ${sections.modular_kitchen_page.services.length} services`,
          icon: ChefHat,
          keys: ["modular_kitchen_page"],
        },
        {
          href: "/admin/contact",
          routeHint: "/admin/contact",
          title: "Contact Page",
          desc: `${sections.footer_contact.phone} · ${sections.footer_contact.email}`,
          icon: Phone,
          keys: ["contact_page"],
        },
        {
          href: "/admin/inquiries",
          routeHint: "/admin/inquiries",
          title: "Form Inquiries",
          desc:
            newInquiriesCount > 0
              ? `${newInquiriesCount} new submission${newInquiriesCount === 1 ? "" : "s"} waiting for review`
              : "View all Contact, Enquiry, Turnkey, Visit & Kitchen submissions",
          icon: Inbox,
        },
        {
          href: "/admin/media",
          routeHint: "/admin/media",
          title: "Media Library",
          desc: "Upload & manage persistent Hostinger PocketBase assets",
          icon: ImageIcon,
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Summary */}
      <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              KBP CMS Studio · Route-Based Architecture
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
              Manage every page and section in order
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Every section has its own dedicated URL (like{" "}
              <span className="font-mono text-xs text-zinc-200">
                /admin/home/departments
              </span>{" "}
              or{" "}
              <span className="font-mono text-xs text-zinc-200">
                /admin/about/sectors
              </span>
              ) with add, edit, delete, duplicate, and reorder controls synced
              live to PocketBase.
            </p>
          </div>
          {allDirty.length > 0 ? (
            <button
              type="button"
              onClick={() => void saveKeys(allDirty)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-[#09090b] transition hover:bg-amber-300 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              Save All Unsaved ({allDirty.length})
            </button>
          ) : null}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="group rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-4 py-3 transition hover:border-zinc-600"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {s.label}
                </p>
                <ArrowRight className="h-3 w-3 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
              </div>
              <p className="mt-1 text-2xl font-semibold text-white">
                {s.value}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Grouped Cards */}
      {groups.map((group) => (
        <div key={group.title} className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            {group.title}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((card) => {
              const Icon = card.icon;
              const isDirty = Boolean(card.keys?.some((k) => dirtyKeys.has(k)));
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-5 transition hover:border-zinc-600 hover:bg-zinc-900"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-200">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex items-center gap-2">
                        {isDirty ? (
                          <span
                            className="h-2 w-2 rounded-full bg-amber-400"
                            title="Unsaved changes"
                          />
                        ) : null}
                        <ArrowRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                      </div>
                    </div>
                    <h4 className="text-sm font-semibold text-white">
                      {card.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {card.desc}
                    </p>
                  </div>
                  <p className="mt-4 font-mono text-[10px] text-zinc-600 transition group-hover:text-zinc-400">
                    {card.routeHint}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
