"use client";

import Link from "next/link";
import { DraftConflict } from "./DraftConflict";
import { rollbackPlan } from "@/lib/cms-rollback";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  ChefHat,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Compass,
  Download,
  ExternalLink,
  Eye,
  Factory,
  FileText,
  FolderKanban,
  Globe,
  Grid3X3,
  Handshake,
  Home,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  Moon,
  Music,
  Navigation,
  Palette,
  Phone,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  UserCheck,
  Wrench,
  X,
} from "lucide-react";
import type { CmsSectionKey } from "@/lib/cms-defaults";
import { useAdmin } from "./AdminContext";
import { AdminLivePreview } from "./AdminLivePreview";
import { AdminSearchModal, AdminSearchTrigger } from "./AdminSearch";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface RouteMeta {
  title: string;
  breadcrumb: BreadcrumbItem[];
  keys: CmsSectionKey[];
  liveHref?: string;
}

const ROUTE_PREVIEW_MAP: Record<string, string> = {
  "/admin": "/preview/home-hero",
  "/admin/global": "/preview/global-navigation",
  "/admin/global/song": "/preview/global-song",
  "/admin/global/footer": "/preview/global-footer",
  "/admin/global/navigation": "/preview/global-navigation",
  "/admin/home": "/preview/home-hero",
  "/admin/home/hero": "/preview/home-hero",
  "/admin/home/stats": "/preview/home-stats",
  "/admin/home/departments": "/preview/home-departments",
  "/admin/home/selected-projects": "/preview/home-selected-projects",
  "/admin/home/transition": "/preview/home-transition",
  "/admin/home/before-after": "/preview/home-before-after",
  "/admin/home/turnkey": "/preview/home-turnkey",
  "/admin/home/clients": "/preview/home-clients",
  "/admin/home/enquiry": "/preview/home-enquiry",
  "/admin/about": "/preview/about-hero",
  "/admin/about/hero": "/preview/about-hero",
  "/admin/about/heritage": "/preview/about-heritage",
  "/admin/about/founder": "/preview/about-founder",
  "/admin/about/sectors": "/preview/about-sectors",
  "/admin/about/methodology": "/preview/about-methodology",
  "/admin/about/trusted": "/preview/about-trusted",
  "/admin/about/manufacturing": "/preview/about-manufacturing",
  "/admin/projects": "/preview/projects-hero",
  "/admin/projects/hero": "/preview/projects-hero",
  "/admin/projects/archive": "/preview/projects-archive",
  "/admin/projects/before-after": "/preview/projects-before-after",
  "/admin/contact": "/preview/contact",
  "/admin/modular-kitchen": "/preview/kitchen-hero",
  "/admin/modular-kitchen/hero": "/preview/kitchen-hero",
  "/admin/modular-kitchen/philosophy": "/preview/kitchen-philosophy",
  "/admin/modular-kitchen/collections": "/preview/kitchen-collections",
  "/admin/modular-kitchen/materials": "/preview/kitchen-materials",
  "/admin/modular-kitchen/services": "/preview/kitchen-services",
  "/admin/modular-kitchen/downloads": "/preview/kitchen-downloads",
  "/admin/modular-kitchen/consultation": "/preview/kitchen-consultation",
  "/admin/inquiries": "/preview/contact",
  "/admin/media": "/preview/home-hero",
};

interface NavChild {
  href: string;
  label: string;
  num: string;
  icon: ComponentType<{ className?: string }>;
  keys: CmsSectionKey[];
}

interface NavGroup {
  id: string;
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  keys: CmsSectionKey[];
  children: NavChild[];
}

const ROUTE_META: Record<string, RouteMeta> = {
  "/admin": {
    title: "Dashboard Overview",
    breadcrumb: [{ label: "Admin" }, { label: "Overview" }],
    keys: [],
    liveHref: "/",
  },
  // Global
  "/admin/global": {
    title: "Global Settings",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "Global" }],
    keys: ["song", "footer_contact", "site_navigation"],
    liveHref: "/",
  },
  "/admin/global/song": {
    title: "Background Audio",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Global", href: "/admin/global" },
      { label: "Song" },
    ],
    keys: ["song"],
    liveHref: "/",
  },
  "/admin/global/footer": {
    title: "Footer & Contact Details",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Global", href: "/admin/global" },
      { label: "Footer" },
    ],
    keys: ["footer_contact"],
    liveHref: "/",
  },
  "/admin/global/navigation": {
    title: "Header, Menu & Branding",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Global", href: "/admin/global" },
      { label: "Navigation & Branding" },
    ],
    keys: ["site_navigation"],
    liveHref: "/",
  },
  // Home
  "/admin/home": {
    title: "Home Page Sections",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "Home Page" }],
    keys: [],
    liveHref: "/",
  },
  "/admin/home/hero": {
    title: "Hero Section",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Hero" },
    ],
    keys: ["home_hero"],
    liveHref: "/",
  },
  "/admin/home/stats": {
    title: "Stats Band",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Stats Band" },
    ],
    keys: ["home_stats"],
    liveHref: "/",
  },
  "/admin/home/departments": {
    title: "Departments",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Departments" },
    ],
    keys: ["home_departments", "home_copy"],
    liveHref: "/#departments",
  },
  "/admin/home/selected-projects": {
    title: "Selected Projects",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Selected Projects" },
    ],
    keys: ["home_selected_projects", "home_copy"],
    liveHref: "/#work",
  },
  "/admin/home/transition": {
    title: "Interlude & Handoff",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Interlude & Handoff" },
    ],
    keys: ["home_transition"],
    liveHref: "/",
  },
  "/admin/home/before-after": {
    title: "Before & After",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Before & After" },
    ],
    keys: ["home_before_after", "home_copy"],
    liveHref: "/#construction",
  },
  "/admin/home/turnkey": {
    title: "Turnkey Scope (01–06)",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Turnkey Scope" },
    ],
    keys: ["home_turnkey"],
    liveHref: "/#turnkey-scope",
  },
  "/admin/home/clients": {
    title: "Client Partnerships & Logos",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Clients" },
    ],
    keys: ["home_clients"],
    liveHref: "/#clients",
  },
  "/admin/home/enquiry": {
    title: "Final Enquiry Band",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Home Page", href: "/admin/home" },
      { label: "Final Enquiry" },
    ],
    keys: ["home_enquiry"],
    liveHref: "/#enquire",
  },
  // About
  "/admin/about": {
    title: "About Page Sections",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "About Page" }],
    keys: [],
    liveHref: "/about",
  },
  "/admin/about/hero": {
    title: "About Hero",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "Hero" },
    ],
    keys: ["about_page"],
    liveHref: "/about",
  },
  "/admin/about/heritage": {
    title: "Heritage Chapters",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "Heritage" },
    ],
    keys: ["about_page"],
    liveHref: "/about",
  },
  "/admin/about/founder": {
    title: "Leadership (2 Phases) & Pillars",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "Leadership (2 Phases)" },
    ],
    keys: ["about_page"],
    liveHref: "/about#founder",
  },
  "/admin/about/sectors": {
    title: "7 Sectors Section",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "7 Sectors" },
    ],
    keys: ["about_page"],
    liveHref: "/about",
  },
  "/admin/about/methodology": {
    title: "Methodology Stages",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "Methodology" },
    ],
    keys: ["about_page"],
    liveHref: "/about",
  },
  "/admin/about/trusted": {
    title: "Trusted By Leading Companies",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "Trusted By" },
    ],
    keys: ["about_page"],
    liveHref: "/#trusted-clients",
  },
  "/admin/about/manufacturing": {
    title: "In-House Manufacturing",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "About Page", href: "/admin/about" },
      { label: "Manufacturing" },
    ],
    keys: ["about_page"],
    liveHref: "/about",
  },
  // Projects
  "/admin/projects": {
    title: "Projects Page Sections",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "Projects Page" }],
    keys: [],
    liveHref: "/projects",
  },
  "/admin/projects/hero": {
    title: "Projects Hero & Page Copy",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Projects Page", href: "/admin/projects" },
      { label: "Hero & Copy" },
    ],
    keys: ["projects_page"],
    liveHref: "/projects",
  },
  "/admin/projects/archive": {
    title: "Full Projects Archive Catalog",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Projects Page", href: "/admin/projects" },
      { label: "Archive Catalog" },
    ],
    keys: ["projects"],
    liveHref: "/projects",
  },
  "/admin/projects/before-after": {
    title: "Projects Before & After (By Tab)",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Projects Page", href: "/admin/projects" },
      { label: "Before & After" },
    ],
    keys: ["projects_page"],
    liveHref: "/projects",
  },
  // Contact
  "/admin/contact": {
    title: "Contact Page",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "Contact Page" }],
    keys: ["contact_page"],
    liveHref: "/contact",
  },
  // Modular Furniture
  "/admin/modular-kitchen": {
    title: "Modular Furniture Sections",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture" },
    ],
    keys: [],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/hero": {
    title: "Kitchen Hero",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Hero" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/philosophy": {
    title: "Design Philosophy Tabs",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Philosophy" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/collections": {
    title: "Kitchen Collections & Plates",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Collections" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/materials": {
    title: "Materials & Finishes",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Materials" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/services": {
    title: "Services & Capabilities",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Services" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/downloads": {
    title: "Downloads & Brochures",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Downloads" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  "/admin/modular-kitchen/consultation": {
    title: "Consultation & Showroom Footer",
    breadcrumb: [
      { label: "Admin", href: "/admin" },
      { label: "Modular Furniture", href: "/admin/modular-kitchen" },
      { label: "Consultation" },
    ],
    keys: ["modular_kitchen_page"],
    liveHref: "/kbp-modular-kitchen",
  },
  // Inquiries
  "/admin/inquiries": {
    title: "Form Submissions & Enquiries",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "Inquiries" }],
    keys: [],
  },
  // Media
  "/admin/media": {
    title: "Media Library",
    breadcrumb: [{ label: "Admin", href: "/admin" }, { label: "Media Library" }],
    keys: [],
  },
};

const RELATED_LINKS: Record<string, { href: string; label: string }[]> = {
  "/admin/global/footer": [
    { href: "/admin/contact", label: "Contact Page Details" },
    { href: "/admin/about/manufacturing", label: "Factory Locations" },
    { href: "/admin/inquiries", label: "Form Inquiries" },
  ],
  "/admin/global/song": [
    { href: "/admin/media", label: "Media Library" },
  ],
  "/admin/home/before-after": [
    { href: "/admin/projects/before-after", label: "Projects Page Before & After (By Tab)" },
    { href: "/admin/projects/hero", label: "Projects Page Copy" },
  ],
  "/admin/home/clients": [
    { href: "/admin/about/trusted", label: "About Page Marquee Heading" },
  ],
  "/admin/home/selected-projects": [
    { href: "/admin/projects/archive", label: "Full Projects Archive" },
  ],
  "/admin/about/trusted": [
    { href: "/admin/home/clients", label: "Edit Partner Logos" },
  ],
  "/admin/about/manufacturing": [
    { href: "/admin/global/footer", label: "Footer Workshop Line" },
  ],
  "/admin/about/sectors": [
    { href: "/admin/projects/archive", label: "Projects Archive" },
  ],
  "/admin/projects/hero": [
    { href: "/admin/projects/archive", label: "Projects Archive Catalog" },
    { href: "/admin/projects/before-after", label: "Before & After (By Tab)" },
  ],
  "/admin/projects/before-after": [
    { href: "/admin/home/before-after", label: "Home Page Before & After" },
    { href: "/admin/projects/archive", label: "Projects Archive Catalog" },
  ],
  "/admin/projects/archive": [
    { href: "/admin/home/selected-projects", label: "Home Featured Carousel" },
    { href: "/admin/media", label: "Media Library" },
  ],
  "/admin/modular-kitchen/collections": [
    { href: "/admin/modular-kitchen/services", label: "Catalogue & Services" },
    { href: "/admin/media", label: "Media Library" },
  ],
  "/admin/modular-kitchen/services": [
    { href: "/admin/modular-kitchen/collections", label: "Kitchen Collections" },
  ],
  "/admin/modular-kitchen/consultation": [
    { href: "/admin/inquiries", label: "Kitchen Form Inquiries" },
    { href: "/admin/global/footer", label: "Global Footer Contact" },
  ],
  "/admin/contact": [
    { href: "/admin/inquiries", label: "Submitted Contact Forms" },
    { href: "/admin/global/footer", label: "Shared Footer Contact" },
  ],
  "/admin/inquiries": [
    { href: "/admin/contact", label: "Contact Page Settings" },
    { href: "/admin/modular-kitchen/consultation", label: "Kitchen Consultation Copy" },
  ],
  "/admin/media": [
    { href: "/admin/home/departments", label: "Departments" },
    { href: "/admin/projects/archive", label: "Projects Archive" },
    { href: "/admin/modular-kitchen/collections", label: "Kitchen Collections" },
  ],
};

const NAV_GROUPS: NavGroup[] = [
  {
    id: "global",
    href: "/admin/global",
    label: "Global",
    icon: Globe,
    keys: ["song", "footer_contact", "site_navigation"],
    children: [
      {
        href: "/admin/global/song",
        num: "01",
        label: "Background Audio",
        icon: Music,
        keys: ["song"],
      },
      {
        href: "/admin/global/footer",
        num: "02",
        label: "Footer & Contact",
        icon: FileText,
        keys: ["footer_contact"],
      },
      {
        href: "/admin/global/navigation",
        num: "03",
        label: "Header & Menu",
        icon: Navigation,
        keys: ["site_navigation"],
      },
    ],
  },
  {
    id: "home",
    href: "/admin/home",
    label: "Home Page",
    icon: Home,
    keys: [
      "home_hero",
      "home_stats",
      "home_copy",
      "home_departments",
      "home_selected_projects",
      "home_transition",
      "home_before_after",
      "home_turnkey",
      "home_clients",
      "home_enquiry",
    ],
    children: [
      {
        href: "/admin/home/hero",
        num: "01",
        label: "Hero",
        icon: Sparkles,
        keys: ["home_hero"],
      },
      {
        href: "/admin/home/stats",
        num: "02",
        label: "Stats Band",
        icon: BarChart3,
        keys: ["home_stats"],
      },
      {
        href: "/admin/home/departments",
        num: "03",
        label: "Departments",
        icon: Layers,
        keys: ["home_departments", "home_copy"],
      },
      {
        href: "/admin/home/selected-projects",
        num: "04",
        label: "Selected Projects",
        icon: FolderKanban,
        keys: ["home_selected_projects", "home_copy"],
      },
      {
        href: "/admin/home/transition",
        num: "05",
        label: "Interlude & Handoff",
        icon: Compass,
        keys: ["home_transition"],
      },
      {
        href: "/admin/home/before-after",
        num: "06",
        label: "Before & After",
        icon: SlidersHorizontal,
        keys: ["home_before_after", "home_copy"],
      },
      {
        href: "/admin/home/turnkey",
        num: "07",
        label: "Turnkey Scope",
        icon: ClipboardList,
        keys: ["home_turnkey"],
      },
      {
        href: "/admin/home/clients",
        num: "08",
        label: "Client Partnerships",
        icon: Handshake,
        keys: ["home_clients"],
      },
      {
        href: "/admin/home/enquiry",
        num: "09",
        label: "Final Enquiry",
        icon: Megaphone,
        keys: ["home_enquiry"],
      },
    ],
  },
  {
    id: "about",
    href: "/admin/about",
    label: "About Page",
    icon: Building2,
    keys: ["about_page"],
    children: [
      {
        href: "/admin/about/hero",
        num: "01",
        label: "Hero",
        icon: Sparkles,
        keys: ["about_page"],
      },
      {
        href: "/admin/about/heritage",
        num: "02",
        label: "Heritage",
        icon: BookOpen,
        keys: ["about_page"],
      },
      {
        href: "/admin/about/founder",
        num: "03",
        label: "Leadership (2 Phases)",
        icon: UserCheck,
        keys: ["about_page"],
      },
      {
        href: "/admin/about/sectors",
        num: "04",
        label: "7 Sectors",
        icon: Grid3X3,
        keys: ["about_page"],
      },
      {
        href: "/admin/about/methodology",
        num: "05",
        label: "Methodology",
        icon: Compass,
        keys: ["about_page"],
      },
      {
        href: "/admin/about/trusted",
        num: "06",
        label: "Trusted By",
        icon: Handshake,
        keys: ["about_page"],
      },
      {
        href: "/admin/about/manufacturing",
        num: "07",
        label: "Manufacturing",
        icon: Factory,
        keys: ["about_page"],
      },
    ],
  },
  {
    id: "projects",
    href: "/admin/projects",
    label: "Projects Page",
    icon: FolderKanban,
    keys: ["projects_page", "projects"],
    children: [
      {
        href: "/admin/projects/hero",
        num: "01",
        label: "Hero & Copy",
        icon: FileText,
        keys: ["projects_page"],
      },
      {
        href: "/admin/projects/archive",
        num: "02",
        label: "Archive Catalog",
        icon: LayoutGrid,
        keys: ["projects"],
      },
      {
        href: "/admin/projects/before-after",
        num: "03",
        label: "Before & After",
        icon: SlidersHorizontal,
        keys: ["projects_page"],
      },
    ],
  },
  {
    id: "modular-kitchen",
    href: "/admin/modular-kitchen",
    label: "Modular Furniture",
    icon: ChefHat,
    keys: ["modular_kitchen_page"],
    children: [
      {
        href: "/admin/modular-kitchen/hero",
        num: "01",
        label: "Hero",
        icon: Sparkles,
        keys: ["modular_kitchen_page"],
      },
      {
        href: "/admin/modular-kitchen/philosophy",
        num: "02",
        label: "Philosophy",
        icon: BookOpen,
        keys: ["modular_kitchen_page"],
      },
      {
        href: "/admin/modular-kitchen/collections",
        num: "03",
        label: "Collections",
        icon: LayoutGrid,
        keys: ["modular_kitchen_page"],
      },
      {
        href: "/admin/modular-kitchen/materials",
        num: "04",
        label: "Materials",
        icon: Palette,
        keys: ["modular_kitchen_page"],
      },
      {
        href: "/admin/modular-kitchen/services",
        num: "05",
        label: "Services",
        icon: Wrench,
        keys: ["modular_kitchen_page"],
      },
      {
        href: "/admin/modular-kitchen/downloads",
        num: "06",
        label: "Downloads",
        icon: Download,
        keys: ["modular_kitchen_page"],
      },
      {
        href: "/admin/modular-kitchen/consultation",
        num: "07",
        label: "Consultation",
        icon: MessageSquare,
        keys: ["modular_kitchen_page"],
      },
    ],
  },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const {
    authenticated,
    sections,
    dirtyKeys,
    saving,
    clearingCache,
    toast,
    theme,
    newInquiriesCount,
    toggleTheme,
    login,
    logout,
    saveKeys,
    history: rollbackHistory,
    conflicts,
    resolveConflict,
    rollbackKeys,
    clearCache,
  } = useAdmin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      if (window.localStorage.getItem("kbp_admin_preview_open") === "1") {
        setPreviewOpen(true);
      }
      if (window.localStorage.getItem("kbp_admin_preview_expanded") === "1") {
        setPreviewExpanded(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const togglePreview = () => {
    setPreviewOpen((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("kbp_admin_preview_open", next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const togglePreviewExpanded = () => {
    setPreviewExpanded((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(
          "kbp_admin_preview_expanded",
          next ? "1" : "0"
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const searchPages = useMemo(
    () =>
      Object.entries(ROUTE_META).map(([href, m]) => ({
        href,
        title: m.title,
        breadcrumb: m.breadcrumb.map((b) => b.label).join(" › "),
      })),
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleGroup = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      await login(email, password);
      setPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  if (authenticated === null) {
    return (
      <div
        className="admin-root flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-300"
        data-admin-theme={theme}
        data-theme={theme === "light" ? "paper" : "hero"}
      >
        <p className="font-mono text-xs uppercase tracking-widest">
          Connecting to KBP CMS...
        </p>
        <div hidden aria-hidden="true" inert>
          {children}
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div
        className="admin-root relative flex min-h-screen items-center justify-center bg-zinc-950 p-6 text-zinc-100"
        data-admin-theme={theme}
        data-theme={theme === "light" ? "paper" : "hero"}
      >
        <div className="fixed right-5 top-5 z-10">
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
        </div>
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-2xl"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                KBP Interior Projects · Est. 1974
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">
                CMS Admin Panel
              </h1>
              <p className="mt-1 text-xs text-zinc-400">
                Sign in with your Hostinger PocketBase superuser account.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-2.5">
              <ShieldCheck className="h-5 w-5 text-zinc-200" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400"
              >
                Superuser Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          {loginError ? (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {loginError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loggingIn}
            className="admin-primary-btn w-full rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
          >
            {loggingIn ? "Authenticating..." : "Sign In to Dashboard"}
          </button>
        </form>
        <div hidden aria-hidden="true" inert>
          {children}
        </div>
      </div>
    );
  }

  const meta = ROUTE_META[pathname] ?? {
    title: "Admin",
    breadcrumb: [{ label: "Admin", href: "/admin" }],
    keys: [],
  };
  const allDirtyKeys = Array.from(dirtyKeys);
  const plan = rollbackPlan(meta.keys, dirtyKeys, rollbackHistory);
  const rollbackHint = plan?.discard
    ? "Discard unsaved changes and restore saved content"
    : plan ? `Preview the version before ${new Date(plan.replacedAt).toLocaleString()}`
      : "No previous version available for this section";
  const routeDirty = meta.keys.some((k) => dirtyKeys.has(k));
  const showSaveAll =
    allDirtyKeys.length > 0 &&
    (meta.keys.length === 0 ||
      allDirtyKeys.some((k) => !meta.keys.includes(k)));

  const activeGroup = NAV_GROUPS.find(
    (g) => pathname === g.href || g.children.some((c) => pathname === c.href)
  );
  const activeChildIndex = activeGroup
    ? activeGroup.children.findIndex((c) => pathname === c.href)
    : -1;
  const prevChild =
    activeGroup && activeChildIndex > 0
      ? activeGroup.children[activeChildIndex - 1]
      : null;
  const nextChild =
    activeGroup &&
    activeChildIndex >= 0 &&
    activeChildIndex < activeGroup.children.length - 1
      ? activeGroup.children[activeChildIndex + 1]
      : null;
  const relatedLinks = RELATED_LINKS[pathname] || [];
  const isStandalonePage =
    pathname === "/admin/contact" ||
    pathname === "/admin/inquiries" ||
    pathname === "/admin/media";

  return (
    <div
      className="admin-root flex min-h-screen bg-zinc-950 text-zinc-100"
      data-admin-theme={theme}
      data-theme={theme === "light" ? "paper" : "hero"}
    >
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      {/* Sidebar */}
      <aside
        data-lenis-prevent=""
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between border-r border-zinc-800/80 bg-zinc-950 p-4 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div
          data-lenis-prevent=""
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1"
        >
          <div className="mb-5 flex items-center justify-between px-1.5 pt-1">
            <Link
              href="/admin"
              onClick={() => setSidebarOpen(false)}
              className="block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                KBP Interior Projects
              </p>
              <h2 className="text-base font-semibold tracking-tight text-white">
                CMS Studio
              </h2>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 lg:hidden"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mb-3">
            <AdminSearchTrigger
              fullWidth
              onClick={() => {
                setSidebarOpen(false);
                setSearchOpen(true);
              }}
            />
          </div>

          <nav className="space-y-4">
            {/* Overview & Inquiries */}
            <div className="space-y-0.5">
              <NavLink
                href="/admin"
                label="Overview"
                icon={LayoutDashboard}
                active={pathname === "/admin"}
                onNavigate={() => setSidebarOpen(false)}
              />
              <NavLink
                href="/admin/inquiries"
                label="Form Inquiries"
                icon={Inbox}
                active={pathname === "/admin/inquiries"}
                badgeCount={newInquiriesCount}
                onNavigate={() => setSidebarOpen(false)}
              />
            </div>

            {/* Collapsible Page Groups */}
            <div className="space-y-1">
              {NAV_GROUPS.map((group) => {
                const GroupIcon = group.icon;
                const isGroupRoute = pathname === group.href;
                const hasActiveChild = group.children.some(
                  (c) => pathname === c.href
                );
                const isOpen =
                  collapsed[group.id] !== undefined
                    ? !collapsed[group.id]
                    : isGroupRoute || hasActiveChild || group.id === "home";
                const groupDirty = group.keys.some((k) => dirtyKeys.has(k));

                return (
                  <div
                    key={group.id}
                    className={`rounded-xl transition ${
                      isOpen && !isGroupRoute
                        ? "bg-zinc-900/40 pb-1.5"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex items-stretch overflow-hidden rounded-xl transition ${
                        isGroupRoute
                          ? "admin-nav-active bg-white text-zinc-950 shadow-sm"
                          : hasActiveChild
                            ? "text-white hover:bg-zinc-900/70"
                            : "text-zinc-300 hover:bg-zinc-900/70 hover:text-white"
                      }`}
                    >
                      <Link
                        href={group.href}
                        onClick={() => setSidebarOpen(false)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2.5 text-[13px] font-medium"
                      >
                        <GroupIcon className="h-4 w-4 shrink-0 opacity-85" />
                        <span className="truncate">{group.label}</span>
                        {groupDirty ? (
                          <span
                            className={`ml-auto h-1.5 w-1.5 shrink-0 rounded-full ${
                              isGroupRoute ? "bg-amber-500" : "bg-amber-400"
                            }`}
                            title="Unsaved changes in this group"
                          />
                        ) : null}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        className={`admin-nav-chevron flex shrink-0 items-center justify-center self-stretch px-3 transition ${
                          isGroupRoute
                            ? "admin-nav-muted text-zinc-600"
                            : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"
                        }`}
                        aria-label={`Toggle ${group.label} sections`}
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            isOpen ? "rotate-0" : "-rotate-90"
                          }`}
                        />
                      </button>
                    </div>

                    {isOpen ? (
                      <div className="ml-4 mt-1 space-y-0.5 border-l border-zinc-800/80 pl-2.5 pr-1.5">
                        {group.children.map((child) => (
                          <NavLink
                            key={child.href}
                            href={child.href}
                            num={child.num}
                            label={child.label}
                            icon={child.icon}
                            active={pathname === child.href}
                            dirty={child.keys.some((k) => dirtyKeys.has(k))}
                            compact
                            onNavigate={() => setSidebarOpen(false)}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Standalone Pages & Assets */}
            <div className="space-y-1 border-t border-zinc-800/70 pt-3">
              <p className="px-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Direct Pages & Assets
              </p>
              <NavLink
                href="/admin/contact"
                label="Contact Page"
                icon={Phone}
                active={pathname === "/admin/contact"}
                dirty={dirtyKeys.has("contact_page")}
                onNavigate={() => setSidebarOpen(false)}
              />
              <NavLink
                href="/admin/media"
                label="Media Library"
                icon={ImageIcon}
                active={pathname === "/admin/media"}
                onNavigate={() => setSidebarOpen(false)}
              />
            </div>
          </nav>
        </div>

        <div className="mt-4 space-y-2 border-t border-zinc-800/80 pt-3">
          {allDirtyKeys.length > 0 ? (
            <button
              type="button"
              onClick={() => void saveKeys(allDirtyKeys)}
              disabled={saving}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              Save All ({allDirtyKeys.length})
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => void clearCache()}
            disabled={clearingCache}
            title="Clear the 1-hour server cache and refresh live data everywhere"
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-200 transition hover:bg-zinc-800 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${clearingCache ? "animate-spin" : ""}`}
            />
            {clearingCache ? "Refreshing Cache..." : "Refresh Live Cache"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              togglePreview();
            }}
            aria-pressed={previewOpen}
            className={`flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
              previewOpen
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:bg-zinc-800"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {previewOpen ? "Hide Live Preview" : "Live Preview"}
          </button>
          <a
            href={meta.liveHref || "/"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Live Site
          </a>
          <button
            type="button"
            onClick={() => void logout()}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs text-zinc-400 hover:bg-zinc-900 hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 bg-zinc-950/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-zinc-800 p-2 text-zinc-300 hover:bg-zinc-900 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                {meta.breadcrumb.map((part, i) => (
                  <span key={`${part.label}-${i}`} className="flex items-center gap-1">
                    {i > 0 ? <ChevronRight className="h-3 w-3" /> : null}
                    {part.href ? (
                      <Link
                        href={part.href}
                        className="transition hover:text-zinc-200"
                      >
                        {part.label}
                      </Link>
                    ) : (
                      <span className="text-zinc-300">{part.label}</span>
                    )}
                  </span>
                ))}
              </div>
              <h1 className="text-lg font-semibold tracking-tight text-white">
                {meta.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AdminSearchTrigger onClick={() => setSearchOpen(true)} />
            <button
              type="button"
              onClick={togglePreview}
              aria-pressed={previewOpen}
              title={
                previewOpen
                  ? "Hide live preview panel"
                  : "Open live preview to see unsaved changes in real time"
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                previewOpen
                  ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-300"
                  : "border-zinc-800 bg-zinc-900/70 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Preview</span>
              {previewOpen ? (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              ) : null}
            </button>
            <ThemeToggleButton theme={theme} onToggle={toggleTheme} />

            {routeDirty ? (
              <span className="hidden rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 sm:inline-block">
                Unsaved changes
              </span>
            ) : null}

            {showSaveAll ? (
              <button
                type="button"
                onClick={() => void saveKeys(allDirtyKeys)}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-500/25 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                Save All ({allDirtyKeys.length})
              </button>
            ) : null}

            {meta.keys.length > 0 ? (
              <>
                <button
                  type="button"
                  onClick={() => rollbackKeys(meta.keys)}
                  disabled={saving || !plan}
                  title={rollbackHint}
                  aria-label="Rollback"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Rollback</span>
                </button>
                <button
                  type="button"
                  onClick={() => void saveKeys(meta.keys)}
                  disabled={saving || !routeDirty}
                  className="admin-primary-btn inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </>
            ) : null}
          </div>
        </header>

        <main
          className={`mx-auto w-full flex-1 p-4 sm:p-6 ${
            previewOpen && !previewExpanded ? "max-w-none" : "max-w-5xl sm:p-8"
          }`}
        >
          {conflicts.map(conflict => (
            <DraftConflict key={conflict.key} conflict={conflict} draft={sections[conflict.key]}
              resolve={value => resolveConflict(conflict.key, value)} />
          ))}
          {/* Quick-Jump Section Tabs inside any grouped page */}
          {activeGroup ? (
            <nav
              aria-label={`${activeGroup.label} sections`}
              className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <Link
                href={activeGroup.href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition ${
                  pathname === activeGroup.href
                    ? "admin-nav-active border-transparent bg-white text-zinc-950 shadow-sm"
                    : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"
                }`}
              >
                <activeGroup.icon className="h-3.5 w-3.5 opacity-80" />
                Overview
              </Link>
              {activeGroup.children.map((child) => {
                const isActive = pathname === child.href;
                const isDirty = child.keys.some((k) => dirtyKeys.has(k));
                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition ${
                      isActive
                        ? "admin-nav-active border-transparent bg-white text-zinc-950 shadow-sm"
                        : "border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "admin-nav-muted text-zinc-600" : "text-zinc-500"
                      }`}
                    >
                      {child.num}
                    </span>
                    <span>{child.label}</span>
                    {isDirty ? (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-amber-500" : "bg-amber-400"
                        }`}
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          ) : isStandalonePage ? (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 px-3 py-1.5 text-[11.5px] font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Overview
              </Link>
            </div>
          ) : null}

          {/* Related Cross-Section Links */}
          {relatedLinks.length > 0 ? (
            <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5 text-xs">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Related:
              </span>
              {relatedLinks.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
                >
                  {rel.label}
                  <ArrowRight className="h-3 w-3 opacity-70" />
                </Link>
              ))}
            </div>
          ) : null}

          {children}

          {/* Previous / Hub / Next Section Pager */}
          {activeGroup && activeChildIndex >= 0 ? (
            <nav
              aria-label="Section navigation"
              className="mt-8 grid grid-cols-1 gap-3 border-t border-zinc-800/80 pt-6 sm:grid-cols-3"
            >
              <div>
                {prevChild ? (
                  <Link
                    href={prevChild.href}
                    className="group flex h-full items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-left transition hover:border-zinc-600 hover:bg-zinc-900"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:-translate-x-0.5 group-hover:text-white" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Previous · {prevChild.num}
                      </span>
                      <span className="block truncate text-xs font-medium text-zinc-100">
                        {prevChild.label}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href={activeGroup.href}
                    className="group flex h-full items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-left transition hover:border-zinc-600 hover:bg-zinc-900"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:-translate-x-0.5 group-hover:text-white" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Back to Hub
                      </span>
                      <span className="block truncate text-xs font-medium text-zinc-100">
                        All {activeGroup.label}
                      </span>
                    </div>
                  </Link>
                )}
              </div>

              <Link
                href={activeGroup.href}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800/80 px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-zinc-400 transition hover:border-zinc-600 hover:text-zinc-100"
              >
                <activeGroup.icon className="h-3.5 w-3.5" />
                {activeGroup.label} Hub
              </Link>

              <div>
                {nextChild ? (
                  <Link
                    href={nextChild.href}
                    className="group flex h-full items-center justify-end gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-right transition hover:border-zinc-600 hover:bg-zinc-900"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Next · {nextChild.num}
                      </span>
                      <span className="block truncate text-xs font-medium text-zinc-100">
                        {nextChild.label}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                ) : (
                  <Link
                    href="/admin"
                    className="group flex h-full items-center justify-end gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-right transition hover:border-zinc-600 hover:bg-zinc-900"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Done with {activeGroup.label}
                      </span>
                      <span className="block truncate text-xs font-medium text-zinc-100">
                        Dashboard Overview
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                )}
              </div>
            </nav>
          ) : null}
        </main>
      </div>

      <AdminLivePreview
        open={previewOpen}
        onClose={() => {
          setPreviewOpen(false);
          try {
            window.localStorage.setItem("kbp_admin_preview_open", "0");
          } catch {
            // Ignore storage errors
          }
        }}
        defaultHref={ROUTE_PREVIEW_MAP[pathname] || "/preview/home-hero"}
        liveHref={meta.liveHref || "/"}
        sections={sections}
        dirtyCount={allDirtyKeys.length}
        expanded={previewExpanded}
        onToggleExpand={togglePreviewExpanded}
      />

      <AdminSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        pages={searchPages}
      />

      {toast ? (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-2xl ${
            toast.error
              ? "border-red-500/40 bg-red-950/90 text-red-200"
              : "border-emerald-500/40 bg-emerald-950/90 text-emerald-200"
          }`}
        >
          {toast.msg}
        </div>
      ) : null}
    </div>
  );
}

function ThemeToggleButton({
  theme,
  onToggle,
}: {
  theme: "dark" | "light";
  onToggle: () => void;
}) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch admin to light theme" : "Switch admin to dark theme"}
      title={isDark ? "Switch to light theme (Admin only)" : "Switch to dark theme (Admin only)"}
      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-amber-400" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-zinc-300" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
}

function NavLink({
  href,
  label,
  num,
  icon: Icon,
  active,
  dirty,
  badgeCount,
  compact,
  onNavigate,
}: {
  href: string;
  label: string;
  num?: string;
  icon: ComponentType<{ className?: string }>;
  active: boolean;
  dirty?: boolean;
  badgeCount?: number;
  compact?: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`flex w-full items-center gap-2.5 rounded-xl transition ${
        compact ? "px-2.5 py-2 text-[12px]" : "px-3 py-2.5 text-[13px] font-medium"
      } ${
        active
          ? "admin-nav-active bg-white font-medium text-zinc-950 shadow-sm"
          : "text-zinc-300 hover:bg-zinc-900/70 hover:text-white"
      }`}
    >
      {num ? (
        <span
          className={`font-mono text-[10px] ${
            active ? "admin-nav-muted text-zinc-600" : "text-zinc-500"
          }`}
        >
          {num}
        </span>
      ) : (
        <Icon className="h-4 w-4 shrink-0 opacity-85" />
      )}
      <span className="flex-1 truncate">{label}</span>
      {badgeCount && badgeCount > 0 ? (
        <span className="rounded-full bg-amber-400 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-[#09090b]">
          {badgeCount}
        </span>
      ) : null}
      {dirty ? (
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            active ? "bg-amber-500" : "bg-amber-400"
          }`}
          title="Unsaved changes"
        />
      ) : null}
    </Link>
  );
}
