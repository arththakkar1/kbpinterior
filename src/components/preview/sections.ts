export type PreviewSectionGroup =
  | "Global"
  | "Home Page"
  | "About Page"
  | "Projects Page"
  | "Modular Furniture"
  | "Contact Page";

export interface PreviewSectionDef {
  id: string;
  label: string;
  group: PreviewSectionGroup;
  liveHref: string;
  theme: "hero" | "paper" | "photo" | "hpac" | "night";
}

export const PREVIEW_SECTIONS: PreviewSectionDef[] = [
  // Global
  {
    id: "global-song",
    label: "Global · Background Audio",
    group: "Global",
    liveHref: "/",
    theme: "night",
  },
  {
    id: "global-footer",
    label: "Global · Footer & Contact",
    group: "Global",
    liveHref: "/",
    theme: "night",
  },
  {
    id: "global-navigation",
    label: "Global · Header & Menu",
    group: "Global",
    liveHref: "/",
    theme: "night",
  },

  // Home Page
  {
    id: "home-hero",
    label: "Home · Hero",
    group: "Home Page",
    liveHref: "/",
    theme: "hero",
  },
  {
    id: "home-stats",
    label: "Home · Stats Band",
    group: "Home Page",
    liveHref: "/#studio",
    theme: "photo",
  },
  {
    id: "home-departments",
    label: "Home · Departments",
    group: "Home Page",
    liveHref: "/#departments",
    theme: "paper",
  },
  {
    id: "home-selected-projects",
    label: "Home · Selected Projects",
    group: "Home Page",
    liveHref: "/#work",
    theme: "paper",
  },
  {
    id: "home-transition",
    label: "Home · Interlude & Handoff",
    group: "Home Page",
    liveHref: "/",
    theme: "paper",
  },
  {
    id: "home-before-after",
    label: "Home · Before & After",
    group: "Home Page",
    liveHref: "/#construction",
    theme: "hpac",
  },
  {
    id: "home-turnkey",
    label: "Home · Turnkey Scope (01–06)",
    group: "Home Page",
    liveHref: "/#turnkey-scope",
    theme: "hpac",
  },
  {
    id: "home-clients",
    label: "Home · Client Partnerships",
    group: "Home Page",
    liveHref: "/#clients",
    theme: "paper",
  },
  {
    id: "home-enquiry",
    label: "Home · Final Enquiry",
    group: "Home Page",
    liveHref: "/#enquire",
    theme: "photo",
  },

  // About Page
  {
    id: "about-hero",
    label: "About · Hero",
    group: "About Page",
    liveHref: "/about",
    theme: "night",
  },
  {
    id: "about-heritage",
    label: "About · Our History",
    group: "About Page",
    liveHref: "/about",
    theme: "paper",
  },
  {
    id: "about-founder",
    label: "About · Leadership (2 Phases)",
    group: "About Page",
    liveHref: "/about#founder",
    theme: "night",
  },
  {
    id: "about-sectors",
    label: "About · 7 Sectors",
    group: "About Page",
    liveHref: "/about#sectors",
    theme: "night",
  },
  {
    id: "about-methodology",
    label: "About · Process",
    group: "About Page",
    liveHref: "/about#methodology",
    theme: "paper",
  },
  {
    id: "about-trusted",
    label: "Home · Client Logos Carousel",
    group: "About Page",
    liveHref: "/#trusted-clients",
    theme: "paper",
  },
  {
    id: "about-manufacturing",
    label: "About · Factories & Locations",
    group: "About Page",
    liveHref: "/about#factories",
    theme: "night",
  },

  // Projects Page
  {
    id: "projects-hero",
    label: "Projects · Hero & Copy",
    group: "Projects Page",
    liveHref: "/projects",
    theme: "night",
  },
  {
    id: "projects-archive",
    label: "Projects · Archive Catalog",
    group: "Projects Page",
    liveHref: "/projects#archive",
    theme: "paper",
  },
  {
    id: "projects-before-after",
    label: "Projects · Before & After",
    group: "Projects Page",
    liveHref: "/projects",
    theme: "night",
  },

  // Modular Furniture
  {
    id: "kitchen-hero",
    label: "Modular Furniture · Hero",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen",
    theme: "night",
  },
  {
    id: "kitchen-philosophy",
    label: "Modular Furniture · Philosophy",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen#philosophy",
    theme: "paper",
  },
  {
    id: "kitchen-collections",
    label: "Modular Furniture · Collections",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen#collections",
    theme: "paper",
  },
  {
    id: "kitchen-materials",
    label: "Modular Furniture · Materials",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen#materials",
    theme: "paper",
  },
  {
    id: "kitchen-services",
    label: "Modular Furniture · Services",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen#services",
    theme: "paper",
  },
  {
    id: "kitchen-downloads",
    label: "Modular Furniture · Downloads",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen#downloads",
    theme: "paper",
  },
  {
    id: "kitchen-consultation",
    label: "Modular Furniture · Consultation",
    group: "Modular Furniture",
    liveHref: "/kbp-modular-kitchen#consultation",
    theme: "paper",
  },

  // Contact Page
  {
    id: "contact",
    label: "Contact Page",
    group: "Contact Page",
    liveHref: "/contact",
    theme: "night",
  },
];

export const PREVIEW_SECTION_MAP = new Map<string, PreviewSectionDef>(
  PREVIEW_SECTIONS.map((s) => [s.id, s])
);

export const PREVIEW_GROUPS: PreviewSectionGroup[] = [
  "Global",
  "Home Page",
  "About Page",
  "Projects Page",
  "Modular Furniture",
  "Contact Page",
];
