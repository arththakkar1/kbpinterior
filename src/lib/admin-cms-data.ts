import {
  BEFORE_AFTER_PAIRS,
  CLIENTS_HEADER,
  CLIENT_SECTORS,
  DEPARTMENTS,
  FOOTER_LINKS,
  HERO_CONFIG,
  MENU_LINKS,
  PROJECTS_CATALOG,
  REALTY_WORLDS,
  SELECTED_PROJECTS,
  TURNKEY_DISCIPLINES,
  type BeforeAfterPair,
  type ClientSector,
  type DepartmentData,
  type FeaturedProject,
  type NavItem,
  type ProjectRecord,
  type RealtyWorld,
  type TurnkeyDiscipline,
} from "@/lib/site-data";

export type AdminPageGroup =
  | "global"
  | "home"
  | "about"
  | "projects"
  | "contact";

export type AdminSectionId =
  | "global-nav"
  | "home-hero"
  | "home-stats"
  | "home-departments"
  | "home-selected-projects"
  | "home-learning"
  | "home-realty"
  | "home-transition"
  | "home-before-after"
  | "home-turnkey"
  | "home-clients"
  | "home-final-cta"
  | "about-hero"
  | "about-legacy"
  | "about-founder"
  | "about-sectors"
  | "about-methodology"
  | "about-factories"
  | "about-locations"
  | "projects-hero"
  | "projects-catalog"
  | "projects-curtain"
  | "contact-page"
  | "contact-form";

export interface AdminSectionMeta {
  id: AdminSectionId;
  pageGroup: AdminPageGroup;
  pageLabel: string;
  route: string;
  title: string;
  subtitle: string;
  theme: "dark" | "paper" | "photo";
}

export interface LegacyChapterItem {
  tab: string;
  kicker: string;
  title: string;
  copy: string;
  stat: string;
  statDesc: string;
  src: string;
  alt: string;
}

export interface AdminCmsState {
  globalNav: {
    brandName: string;
    headerCtaLabel: string;
    menuLinks: NavItem[];
    footerLinks: NavItem[];
    footerTagline: string;
    footerArtwork: string;
  };
  homeHero: {
    srHeading: string;
    line1: string;
    line2: string;
    touchHint: string;
    intro: string;
    ctaLabel: string;
    caption: string;
    photo: string;
  };
  homeStats: {
    figureNumber: string;
    figureSuffix: string;
    caption: string;
    image: string;
    imageAlt: string;
  };
  homeDepartments: DepartmentData[];
  homeSelectedProjects: {
    sectionLabel: string;
    ctaLabel: string;
    items: FeaturedProject[];
  };
  homeLearning: {
    title: string;
    line: string;
    ctaLabel: string;
    href: string;
    image: string;
  };
  homeRealty: {
    sectionLabel: string;
    items: RealtyWorld[];
  };
  homeTransition: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    fromTitle: string;
    toTitle: string;
    ctaLabel: string;
    imageBefore: string;
    imageAfter: string;
  };
  homeBeforeAfter: {
    kicker: string;
    title: string;
    pairs: BeforeAfterPair[];
  };
  homeTurnkey: {
    eyebrow: string;
    title: string;
    disciplines: TurnkeyDiscipline[];
  };
  homeClients: {
    kicker: string;
    title: string;
    subtitle: string;
    sectors: ClientSector[];
  };
  homeFinalCta: {
    headline: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
    caption: string;
    image: string;
  };
  aboutHero: {
    overline: string;
    titleLine1: string;
    titleAccent: string;
    summary: string;
    bgImage: string;
    metrics: { num: string; label: string }[];
  };
  aboutLegacy: {
    chapters: LegacyChapterItem[];
  };
  aboutFounder: {
    kicker: string;
    role: string;
    name: string;
    quote: string;
    bio: string;
    portraitImage: string;
    pillarsHeading: string;
    pillars: { num: string; title: string; detail: string }[];
  };
  aboutSectors: {
    label: string;
    ctaLabel: string;
    cards: { id: string; code: string; name: string; image: string }[];
  };
  aboutMethodology: {
    kicker: string;
    heading: string;
    intro: string;
    stages: { num: string; title: string; copy: string }[];
  };
  aboutFactories: {
    kicker: string;
    heading: string;
    copy1: string;
    copy2: string;
    mainImage: string;
    insetImage: string;
    specs: { key: string; val: string }[];
  };
  aboutLocations: {
    cards: { title: string; copy: string }[];
    closingTitle: string;
    closingPrimaryCta: string;
    closingPhone: string;
  };
  projectsHero: {
    metaLeft: string;
    metaRight: string;
    overline: string;
    titleLine1: string;
    titleItalic: string;
    titleLine2: string;
    summary: string;
    bgImage: string;
    metrics: { num: string; label: string }[];
  };
  projectsCatalog: ProjectRecord[];
  projectsCurtain: {
    chapterTag: string;
    title: string;
    copy: string;
    ctaLabel: string;
    closingTitle: string;
    closingCta: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    studioAddress: string;
    email: string;
    phone: string;
  };
  contactForm: {
    modalTitle: string;
    modalFooterNote: string;
    domains: string[];
    submitLabel: string;
    successTitle: string;
  };
}

export const ADMIN_PAGE_GROUPS: { id: AdminPageGroup; label: string; route: string }[] = [
  { id: "global", label: "Global Chrome", route: "/" },
  { id: "home", label: "Home Page", route: "/" },
  { id: "about", label: "About Page", route: "/about" },
  { id: "projects", label: "Projects Archive", route: "/projects" },
  { id: "contact", label: "Contact & Modal", route: "/contact" },
];

export const ADMIN_SECTIONS: AdminSectionMeta[] = [
  {
    id: "global-nav",
    pageGroup: "global",
    pageLabel: "Global",
    route: "/",
    title: "Navigation & Footer Chrome",
    subtitle: "Header links, CTA button, and footer navigation across all routes.",
    theme: "dark",
  },
  {
    id: "home-hero",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/",
    title: "01 · Hero Drawing Reveal",
    subtitle: "Opening architectural drawing canvas, display headline, and intro copy.",
    theme: "photo",
  },
  {
    id: "home-stats",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/",
    title: "02 · Studio Scale Band (1.4M+)",
    subtitle: "Animated square-footage counter and full-bleed studio photograph.",
    theme: "photo",
  },
  {
    id: "home-departments",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#departments",
    title: "03 · Turnkey Departments (01–08)",
    subtitle: "8 horizontal scroll chapters and slide-out scope drawer deliverables.",
    theme: "paper",
  },
  {
    id: "home-selected-projects",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#projects",
    title: "04 · Selected Projects Carousel",
    subtitle: "3D curved WebGL showcase items linking to the built archive.",
    theme: "dark",
  },
  {
    id: "home-learning",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#learning",
    title: "05 · KBP Learning",
    subtitle: "Student initiative spotlight with artwork and external portal link.",
    theme: "paper",
  },
  {
    id: "home-realty",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#realty",
    title: "06 · Realty Worlds",
    subtitle: "Monkey Forest, A Note of Zen, and Museum of Dreams landscape showcase.",
    theme: "photo",
  },
  {
    id: "home-transition",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#construction",
    title: "07 · Construction Transition",
    subtitle: "Editorial horizontal wipe between architectural drawing and built reality.",
    theme: "dark",
  },
  {
    id: "home-before-after",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#construction",
    title: "08 · Before / After Transformations",
    subtitle: "3 on-site shell vs. handed-over interior comparison pairs.",
    theme: "paper",
  },
  {
    id: "home-turnkey",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#construction",
    title: "09 · Turnkey Execution Checklist",
    subtitle: "Expandable 8-discipline project matrix with itemized scope pills.",
    theme: "paper",
  },
  {
    id: "home-clients",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#clients",
    title: "10 · Prestigious Clients & Associates",
    subtitle: "4 industry sector cards with directional hover plate reveal.",
    theme: "dark",
  },
  {
    id: "home-final-cta",
    pageGroup: "home",
    pageLabel: "Home",
    route: "/#enquire",
    title: "11 · Closing Studio Invitation",
    subtitle: "Full-bleed Oxygen studio garden photography and action CTAs.",
    theme: "photo",
  },
  {
    id: "about-hero",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about",
    title: "01 · Heritage Hero (1971.)",
    subtitle: "Display title, legacy backdrop photo, and 4 studio ledger statistics.",
    theme: "dark",
  },
  {
    id: "about-legacy",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about#legacy",
    title: "02 · Living Legacy 3-Act Chronicle",
    subtitle: "1971 Foundation, 2015 Turnkey Expansion, and Today Pan-India Scale.",
    theme: "paper",
  },
  {
    id: "about-founder",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about#founder",
    title: "03 · Leadership & 3 Pillars",
    subtitle: "Founder Kishor B. Pawar portrait, quote, biography, and core pillars.",
    theme: "paper",
  },
  {
    id: "about-sectors",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about#sectors",
    title: "04 · 7 Core Sectors Served",
    subtitle: "Outward-curved carousel cards with centered overlaid sector titles.",
    theme: "dark",
  },
  {
    id: "about-methodology",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about#methodology",
    title: "05 · Six-Stage Delivery Workflow",
    subtitle: "From BOQ Approval through Samples Sign-Off to Zero-Snag Handover.",
    theme: "paper",
  },
  {
    id: "about-factories",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about#factories",
    title: "06 · In-House Factories & Specs",
    subtitle: "Shilaj & Gota manufacturing facilities, machinery specs, and imagery.",
    theme: "dark",
  },
  {
    id: "about-locations",
    pageGroup: "about",
    pageLabel: "About",
    route: "/about#factories",
    title: "07 · Offices, Showroom & Closing CTA",
    subtitle: "Ahmedabad addresses, phone numbers, email, and bottom callout.",
    theme: "dark",
  },
  {
    id: "projects-hero",
    pageGroup: "projects",
    pageLabel: "Projects",
    route: "/projects",
    title: "01 · Archive Exhibition Hero",
    subtitle: "Editorial headline, pavilion cover, and portfolio ledger bar.",
    theme: "dark",
  },
  {
    id: "projects-catalog",
    pageGroup: "projects",
    pageLabel: "Projects",
    route: "/projects#archive",
    title: "02 · Built Commissions & Bento Plates",
    subtitle: "All 12 projects across Residential, Commercial, Hospitality & Retail.",
    theme: "paper",
  },
  {
    id: "projects-curtain",
    pageGroup: "projects",
    pageLabel: "Projects",
    route: "/projects",
    title: "03 · Transformation Wiper & Closing",
    subtitle: "On-site to turnkey wiper copy and closing brief invitation.",
    theme: "dark",
  },
  {
    id: "contact-page",
    pageGroup: "contact",
    pageLabel: "Contact",
    route: "/contact",
    title: "01 · Contact Us Left Studio Column",
    subtitle: "Heading, lead paragraph, Ahmedabad address, email, and phone link.",
    theme: "dark",
  },
  {
    id: "contact-form",
    pageGroup: "contact",
    pageLabel: "Contact",
    route: "/contact",
    title: "02 · 6-Field Form & Modal Config",
    subtitle: "Domain selector options, submit CTA, and shared Enquiry Modal footer.",
    theme: "dark",
  },
];

export const INITIAL_CMS_STATE: AdminCmsState = {
  globalNav: {
    brandName: "KBP INTERIOR",
    headerCtaLabel: "ENQUIRE",
    menuLinks: MENU_LINKS.map((item) => ({ ...item })),
    footerLinks: FOOTER_LINKS.map((item) => ({ ...item })),
    footerTagline: "First, a drawing. Then, a place to live.",
    footerArtwork: "/assets/img/watercolour-1080.webp",
  },
  homeHero: {
    srHeading: HERO_CONFIG.srHeading,
    line1: HERO_CONFIG.line1,
    line2: HERO_CONFIG.line2,
    touchHint: HERO_CONFIG.touchHint,
    intro: HERO_CONFIG.intro,
    ctaLabel: HERO_CONFIG.ctaLabel,
    caption: HERO_CONFIG.caption,
    photo: HERO_CONFIG.photo,
  },
  homeStats: {
    figureNumber: "1.4",
    figureSuffix: "M+",
    caption: "Sq. ft. turnkey interiors executed since 1971 · Ahmedabad & Pan-India",
    image: "/assets/img/states_image.png",
    imageAlt:
      "Covered architectural pavilion with dark steel columns, terracotta flooring, lounge seating, and dining area opening onto a lawn.",
  },
  homeDepartments: DEPARTMENTS.map((d) => ({
    ...d,
    scopeItems: d.scopeItems ? [...d.scopeItems] : [],
    gallery: d.gallery.map((g) => ({ ...g })),
  })),
  homeSelectedProjects: {
    sectionLabel: "Selected Projects",
    ctaLabel: "Explore all commissions",
    items: SELECTED_PROJECTS.map((p) => ({ ...p })),
  },
  homeLearning: {
    title: "KBP Learning",
    line: "Learn at KBP Interior for free. For students only.",
    ctaLabel: "Open KBP Learning",
    href: "/about",
    image: "/assets/img/learn-studio-1080.webp",
  },
  homeRealty: {
    sectionLabel: "Realty & Landscapes",
    items: REALTY_WORLDS.map((w) => ({ ...w })),
  },
  homeTransition: {
    kicker: "From Drawing Board To Handover",
    headingLine1: "Every joint milled",
    headingLine2: "to architectural intent.",
    fromTitle: "Structural Shell & MEP",
    toTitle: "Turnkey Completion",
    ctaLabel: "Schedule a Site Walkthrough",
    imageBefore: "/assets/img/ba1-before-960.webp",
    imageAfter: "/assets/img/ba1-after-1080.webp",
  },
  homeBeforeAfter: {
    kicker: "Site Transformation",
    title: "On site vs. Handed over",
    pairs: BEFORE_AFTER_PAIRS.map((p) => ({ ...p })),
  },
  homeTurnkey: {
    eyebrow: "Complete Turnkey Execution",
    title: "A standard turnkey interior project includes",
    disciplines: TURNKEY_DISCIPLINES.map((d) => ({ ...d, items: [...d.items] })),
  },
  homeClients: {
    kicker: CLIENTS_HEADER.kicker,
    title: CLIENTS_HEADER.title,
    subtitle: CLIENTS_HEADER.subtitle,
    sectors: CLIENT_SECTORS.map((s) => ({ ...s })),
  },
  homeFinalCta: {
    headline: "Begin with a conversation.",
    primaryCta: "Start a project",
    secondaryCta: "Visit a place",
    tertiaryCta: "Build turnkey",
    caption: "Oxygen, our studio, Ahmedabad",
    image: "/assets/img/oxygen-garden-1080.webp",
  },
  aboutHero: {
    overline: "Ahmedabad, Gujarat · Pan-India Turnkey Execution",
    titleLine1: "Built on Precision. Trusted Since",
    titleAccent: "1971.",
    summary:
      "Founded in 1971 by Kishor B. Pawar, KBP Interior Projects brings architectural intent to life—delivering 1.4M+ sq. ft. of turnkey corporate, pharmaceutical, hospitality, and luxury residential environments.",
    bgImage: "/assets/img/wk-spring-fields-1080.webp",
    metrics: [
      { num: "1971.", label: "55+ Years Heritage · Fine Carpentry" },
      { num: "1.4M+", label: "Sq. Ft. Executed Pan-India" },
      { num: "200+", label: "In-House Craftsmen & Engineers" },
      { num: "02", label: "Dedicated Ahmedabad Factories" },
    ],
  },
  aboutLegacy: {
    chapters: [
      {
        src: "/assets/img/learn-studio-1600.webp",
        alt: "Fine woodworking and studio craftsmanship in Ahmedabad",
        tab: "1971",
        kicker: "01 · The Foundation",
        title: "Fine Carpentry & Furniture Contracting.",
        copy: "KBP Interior Projects began in Ahmedabad with a dedicated focus on bespoke woodworking, architectural joinery, and precision furniture contracting. Built on hands-on workshop discipline and enduring material integrity, the practice became a trusted partner for discerning homeowners and local architects.",
        stat: "55+ Yrs",
        statDesc: "Architectural woodworking & joinery discipline since 1971",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Full-spectrum interior and exterior contracting execution",
        tab: "2015",
        kicker: "02 · Turnkey Expansion",
        title: "Full-Spectrum Interior & Exterior Contracting.",
        copy: "Recognizing the growing demand for single-point accountability on complex commercial and residential sites, KBP expanded into comprehensive turnkey execution—integrating civil works, MEP (Mechanical, Electrical, and Plumbing), architectural millwork, and surface finishing under one roof.",
        stat: "1.4M+",
        statDesc: "Square feet delivered across Pan-India turnkey commissions",
      },
      {
        src: "/assets/img/vis-photo-3d-1080.webp",
        alt: "Pan-India turnkey delivery and HAFELE X KBP showroom",
        tab: "Today",
        kicker: "03 · Pan-India Scale",
        title: "Pan-India Delivery & HAFELE × KBP.",
        copy: "Operating across Ahmedabad, Gujarat, and major cities nationwide with 125–200 craftsmen, engineers, and senior interior specialists, KBP delivers landmark spaces—complemented by two in-house factories and our dedicated HAFELE × KBP architectural hardware and modular kitchen studio at Shilaj Circle.",
        stat: "200+",
        statDesc: "In-house specialists plus Shilaj Circle Experience Center",
      },
    ],
  },
  aboutFounder: {
    kicker: "Leadership & Craftsmanship",
    role: "Founder & Managing Principal",
    name: "Kishor B. Pawar",
    quote:
      "Every architectural detail deserves single-point accountability from raw joinery to final key handover.",
    bio: "Over five decades, Kishor B. Pawar shaped KBP Interior Projects from an artisanal woodworking workshop into an institutional turnkey contracting powerhouse trusted by India's leading pharmaceutical campuses, corporates, and private estates.",
    portraitImage: "/assets/img/cp-wood-workshop-1080.webp",
    pillarsHeading: "Leadership Pillars",
    pillars: [
      {
        num: "01",
        title: "Direct Factory Value",
        detail:
          "In-house manufacturing across our Shilaj and Gota units plus direct wholesale sourcing of major components eliminate middleman markups without compromising material grade.",
      },
      {
        num: "02",
        title: "Senior-Led Accountability",
        detail:
          "Clear accountability lines uniting Project Operation, Planning, Finance, Purchase, Logistics, Factory, and On-Site supervision teams.",
      },
      {
        num: "03",
        title: "Proactive Site Resolution",
        detail:
          "Decades of greenfield and remodeling execution across complex commercial and clinical sites equip our supervisors to resolve site challenges ahead of schedule.",
      },
    ],
  },
  aboutSectors: {
    label: "7 Core Sectors Served",
    ctaLabel: "Explore Executed Projects",
    cards: [
      {
        id: "luxury-residences",
        code: "01",
        name: "Luxury Residences & Penthouses",
        image: "/assets/img/in-tree-court-living-1080.webp",
      },
      {
        id: "corporate-hq",
        code: "02",
        name: "Corporate HQs & Branch Networks",
        image: "/assets/img/ar-longview-1080.webp",
      },
      {
        id: "pharma-rd",
        code: "03",
        name: "Pharmaceutical & R&D Campuses",
        image: "/assets/img/mod-elevated-1080.webp",
      },
      {
        id: "resorts-cafes-lounges",
        code: "04",
        name: "Hotels, Resorts, Cafés & Lounges",
        image: "/assets/img/st-pond-dining-1080.webp",
      },
      {
        id: "hospitals-healthcare",
        code: "05",
        name: "Hospitals & Healthcare Centres",
        image: "/assets/img/in-sun-hall-1080.webp",
      },
      {
        id: "malls-retail-clubs",
        code: "06",
        name: "Malls, Retail Flagships & Club Houses",
        image: "/assets/img/la-pavilion-court-1080.webp",
      },
      {
        id: "universities-education",
        code: "07",
        name: "Universities & Educational Institutions",
        image: "/assets/img/zen-wedding-1080.webp",
      },
    ],
  },
  aboutMethodology: {
    kicker: "Execution Discipline",
    heading: "Structured Six-Stage Turnkey Delivery",
    intro:
      "Every project follows an auditable six-stage workflow structured to eliminate site ambiguity, lock in material quality, and guarantee on-schedule key handover.",
    stages: [
      {
        num: "01",
        title: "BOQ Approval",
        copy: "Detailed itemised Bill of Quantities aligned with architectural project scope, material specifications, and transparent budget targets.",
      },
      {
        num: "02",
        title: "Drawing Preparation",
        copy: "Working drawings, technical MEP layouts, and detailed shop drawings prepared in close collaboration with lead architects.",
      },
      {
        num: "03",
        title: "Samples & Sign-Off",
        copy: "Physical material swatches, veneers, polishes, and functional mock-ups reviewed and formally approved prior to factory cutting.",
      },
      {
        num: "04",
        title: "Submission Approval",
        copy: "Final technical submittals, site readiness checks, and milestone schedules locked in for seamless multi-trade execution.",
      },
      {
        num: "05",
        title: "Production & Installation",
        copy: "Parallel off-site manufacturing at our Ahmedabad factories paired with precision on-site civil, MEP, and joinery installation.",
      },
      {
        num: "06",
        title: "Final Handover",
        copy: "Multi-point quality audit, thorough snag closure, deep cleaning, and ready-to-occupy key handover strictly on schedule.",
      },
    ],
  },
  aboutFactories: {
    kicker: "Infrastructure",
    heading: "In-House Manufacturing & Factories",
    copy1:
      "Equipped with two dedicated Ahmedabad workshops, KBP controls raw material processing, millimeter-accurate joinery, and surface finishing across our 5,500 sq. ft. flagship facility at Shilaj and our bulk production unit at Gota Meldi Estate.",
    copy2:
      "Equipped with imported Optimus multi-head boring machines, high-speed roller edge-banders, calibrated panel saws, and centralized dust-extracted lines, parallel off-site fabrication compresses on-site delivery timelines nationwide.",
    mainImage: "/assets/img/cp-factory-team-1080.webp",
    insetImage: "/assets/img/cp-wood-workshop-1080.webp",
    specs: [
      {
        key: "Unit 01 · Shilaj Flagship (5,500 Sq. Ft.)",
        val: "Bespoke millwork, veneer matching, fine finishing & mock-up assembly near Suramya-7 Road, Shilaj Village",
      },
      {
        key: "Unit 02 · Gota Meldi Estate",
        val: "1137/4 Meldi Estate, Gota — bulk panel processing, Optimus multi-head boring & Pan-India commercial dispatch",
      },
      {
        key: "Precision Machinery Line",
        val: "Imported panel saws, multi-boring heads, automated edge-banders & dust-controlled spray booths",
      },
      {
        key: "Dedicated On-Site Workforce",
        val: "125–200 in-house carpenters, polishers, civil masons, MEP technicians & project engineers",
      },
    ],
  },
  aboutLocations: {
    cards: [
      {
        title: "Head Office (Ahmedabad)",
        copy: "24, Ground Floor, The Orchid Shopping Mall, Near Goberdhan Party Plot, Shilaj Road, Thaltej, Ahmedabad — 380059, Gujarat",
      },
      {
        title: "HAFELE × KBP Showroom",
        copy: "Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd, Thaltej, Ahmedabad — 380058, Gujarat",
      },
      {
        title: "Manufacturing Units",
        copy: "Unit 1 (Shilaj): Suramya-7 Road, Jogani Mata Mandir, Shilaj — 380058 · Unit 2 (Gota): 1137/4, Meldi Estate, Gota, Ahmedabad",
      },
      {
        title: "Direct Inquiries",
        copy: "+91 98980 87683 · +91 78020 00567 · kbpinteriorprojects@gmail.com",
      },
    ],
    closingTitle: "Let's build your next landmark space.",
    closingPrimaryCta: "Request BOQ / Consultation",
    closingPhone: "+91 98980 87683",
  },
  projectsHero: {
    metaLeft: "KBP Interior · Built Monograph 1971—2026",
    metaRight: "Residential · Commercial · Hospitality · Retail",
    overline: "Selected Commissions",
    titleLine1: "Spaces Shaped",
    titleItalic: "In Matter &",
    titleLine2: "Light.",
    summary:
      "Luxury residences, corporate workspaces, hospitality venues, and flagship retail showrooms executed from technical drawing through workshop millwork and zero-snag handover.",
    bgImage: "/assets/img/wk-garden-pavilion-1080.webp",
    metrics: [
      { num: "1.4M+", label: "Sq. Ft. Executed" },
      { num: "04", label: "Core Categories" },
      { num: "08", label: "Turnkey Disciplines" },
      { num: "1971.", label: "Ahmedabad & Pan-India" },
    ],
  },
  projectsCatalog: PROJECTS_CATALOG.map((p) => ({
    ...p,
    disciplines: [...p.disciplines],
    gallery: p.gallery.map((g) => ({ ...g })),
  })),
  projectsCurtain: {
    chapterTag: "01 — 08 Execution Standard",
    title: "From bare concrete shell to move-in ready precision.",
    copy: "Move across the photograph to compare raw structural masonry and laid marble sub-floors with workshop-milled paneling, integrated concealed MEP services, and final turnkey styling.",
    ctaLabel: "Commission Full Turnkey Execution",
    closingTitle: "Have technical drawings or starting from bare shell?",
    closingCta: "Submit Project Brief",
  },
  contactPage: {
    eyebrow: "Contact Us",
    title: "Start a conversation.",
    lead: "Share your details and project domain below. Our studio team will connect with you directly.",
    studioAddress:
      "Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd, Thaltej, Ahmedabad — 380058",
    email: "studio@kbpinterior.com",
    phone: "+91 98250 00000",
  },
  contactForm: {
    modalTitle: "Contact Us",
    modalFooterNote: "studio@kbpinterior.com / Shilaj Circle, Ahmedabad",
    domains: ["Residential", "Commercial", "Hospitality", "Retail"],
    submitLabel: "Send Message",
    successTitle: "Message received.",
  },
};
