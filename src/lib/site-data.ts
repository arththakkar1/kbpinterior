export type StudioId = "design" | "realty" | "construction";
export type ThemeId =
  | "hero"
  | "photo"
  | "purple"
  | "paper"
  | "night"
  | "hpar"
  | "mf"
  | "zen"
  | "mod"
  | "hpac";

export type EnquiryTab = "design" | "visit" | "turnkey";
export type VisitPlaceId = "studio" | "mf" | "zen" | "mod";

export interface NavItem {
  label: string;
  href: string;
  enquiryTab?: EnquiryTab;
}

export interface DepartmentGalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type DepartmentId =
  | "space-planning"
  | "civil-structural"
  | "mep"
  | "carpentry-millwork"
  | "surface-finishes"
  | "furniture-furnishings"
  | "hardware-decor"
  | "management-handover";

export interface DepartmentData {
  id: DepartmentId;
  number: string;
  name: string;
  description: string;
  ctaLabel: string;
  theme: ThemeId;
  paperColor: string;
  bed: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  drawerHref?: string;
  gallery: DepartmentGalleryImage[];
  enquireLabel: string;
  scopeTitle?: string;
  scopeItems?: string[];
}

export interface ClientSector {
  id: string;
  number: string;
  title: string;
  image: string;
  sectorTab: ProjectSectorId;
}

export type ProjectSectorId =
  | "residential"
  | "commercial"
  | "hospitality"
  | "retail";

export type ProjectHighlightCode = "RES" | "COM" | "HSP" | "RTL";

export interface ProjectCategoryMeta {
  id: ProjectSectorId;
  code: ProjectHighlightCode;
  title: string;
  description: string;
}

export type BentoSpan = "hero" | "tall" | "wide" | "square" | "panorama";

export interface ProjectGalleryPlate {
  src: string;
  alt: string;
  caption: string;
  tag: "Architecture" | "Interiors" | "Millwork & Craft" | "Styling & MEP";
  span: BentoSpan;
}

export interface ProjectRecord {
  slug: string;
  code: string;
  title: string;
  sectorId: ProjectSectorId;
  sectorCode: ProjectHighlightCode;
  sectorLabel: string;
  location: string;
  area: string;
  year: string;
  delivery: string;
  coverImage: string;
  coverAlt: string;
  aspect: "wide" | "tall";
  summary: string;
  brief: string;
  disciplines: string[];
  gallery: ProjectGalleryPlate[];
}

export interface FeaturedProject {
  slug: string;
  name: string;
  code: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  fx: number;
}

export interface RealtyWorld {
  id: "mf" | "zen" | "mod";
  sectionId: string;
  theme: ThemeId;
  name: string;
  line: string;
  ctaLabel: string;
  exploreHref: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  tag?: string;
}

export interface BeforeAfterPair {
  id: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

export interface TurnkeyDiscipline {
  id:
    | "space-planning"
    | "civil-structural"
    | "mep"
    | "carpentry-millwork"
    | "surface-finishes"
    | "furniture-furnishings"
    | "hardware-decor"
    | "management-handover";
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export const MENU_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Modular Kitchens", href: "/kbp-modular-kitchen" },
  { label: "Contact us", href: "/contact" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Modular Kitchens", href: "/kbp-modular-kitchen" },
  { label: "Contact us", href: "/contact" },
];

export const HERO_CONFIG = {
  photo: "/assets/img/kbp-hero-atrium-1600.webp",
  photoLg: "/assets/img/kbp-hero-atrium-2400.webp",
  photo4k: "/assets/img/kbp-hero-atrium-3840.webp",
  photoPortrait: "/assets/img/kbp-hero-atrium-portrait-1080.webp",
  pencilColour: "/assets/img/kbp-hero-atrium-colour.webp",
  pencilLines: "/assets/img/kbp-hero-atrium-lines.webp",
  pencilColourSm: "/assets/img/kbp-hero-atrium-colour-1000.webp",
  pencilLinesSm: "/assets/img/kbp-hero-atrium-lines-1000.webp",
  svgDrawing: "/assets/img/kbp-hero-atrium-drawing.svg",
  aspect: 16 / 9,
  water: [0, 0, 0, 0] as [number, number, number, number],
  origin: [0.5, 0.5] as [number, number],
  alt: "KBP Interior symmetrical glass and steel architectural atrium with timber slat ceilings and executive workspaces.",
  srHeading: "KBP Interior.",
  line1: "First, a drawing.",
  line2: "Then, a place to live.",
  touchHint: "Touch the photograph to see its drawing",
  intro:
    "Turnkey interior and exterior contracting from Ahmedabad since 1971 — executing approved plans through bespoke millwork and precision handover.",
  ctaLabel: "View projects",
  caption: "KBP Interior, architectural atrium",
};

export const DEPARTMENTS: DepartmentData[] = [
  {
    id: "space-planning",
    number: "01 / 08",
    name: "Pre-Construction & Material Curation",
    description:
      "Site measurement, BOQ estimation, physical material sampling & project scheduling — executing directly from architect-approved plans.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F4F9FD",
    bed: "dept-visions",
    image: "/assets/img/sty-materials-1080.webp",
    imageAlt:
      "Curated architectural stone, timber veneer, textile swatches, and finish sample board.",
    imageWidth: 1080,
    imageHeight: 503,
    enquireLabel: "Enquire about Pre-Construction",
    scopeTitle: "Pre-Construction & Material Curation Deliverables",
    scopeItems: [
      "On-site laser measurement, level verification, and shell feasibility assessment",
      "Detailed itemised BOQ preparation and transparent cost estimation",
      "Physical sample boards across stone, timber, veneers, laminates, textiles, and hardware",
      "Phased execution scheduling and multi-trade readiness coordination",
    ],
    gallery: [
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Fabric swatches, veneer selections, and finish samples prepared for client sign-off.",
        width: 1080,
        height: 503,
      },
      {
        src: "/assets/img/learn-studio-1080.webp",
        alt: "Material review and sample fabrication inside the Ahmedabad workshop.",
        width: 1080,
        height: 540,
      },
      {
        src: "/assets/img/lens-photo-1080.webp",
        alt: "Completed pavilion executed from approved plans at dusk.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "civil-structural",
    number: "02 / 08",
    name: "Civil & Structural Works",
    description:
      "Flooring in tiles, marble & wood, false ceilings, drywall or glass partitions, wall cladding, and acoustic paneling.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F7F1EE",
    bed: "dept-architecture",
    image: "/assets/img/in-sun-hall-1080.webp",
    imageAlt:
      "Double-height interior hall with precision marble stone flooring, wall surfaces, and architectural stair.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Civil Works",
    scopeTitle: "Civil & Structural Modification Scope",
    scopeItems: [
      "Precision flooring installation across tiles, natural marble, and engineered or solid wood",
      "Multi-level gypsum, grid, and architectural false ceilings",
      "Drywall partitions and acoustic-rated glass partition systems",
      "Structural wall cladding and specialized acoustic paneling",
    ],
    gallery: [
      {
        src: "/assets/img/ba1-before-960.webp",
        alt: "Bare structural hall on site with newly laid marble flooring.",
        width: 960,
        height: 1280,
      },
      {
        src: "/assets/img/ba2-before-960.webp",
        alt: "Interior room in civil plaster stage with framed window openings and stone floor.",
        width: 960,
        height: 1280,
      },
      {
        src: "/assets/img/ar-longview-1080.webp",
        alt: "Finished architectural volumes with structural masonry and glazed facades.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "mep",
    number: "03 / 08",
    name: "MEP (Mechanical, Electrical & Plumbing)",
    description:
      "Concealed wiring, lighting installation, HVAC, fire-fighting sprinkler adjustments, networking cabling & plumbing lines.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#EFF3E6",
    bed: "dept-interior",
    image: "/assets/img/dept3-interior-1080.webp",
    imageAlt:
      "Interior dining hall featuring architectural lighting, ceiling services integration, and stone flooring.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about MEP",
    scopeTitle: "Mechanical, Electrical & Plumbing Systems",
    scopeItems: [
      "Concealed electrical wiring, distribution boards, and load balancing",
      "Architectural, ambient, and task lighting installation",
      "HVAC (air conditioning, ducting, and fresh-air ventilation)",
      "Fire-fighting and sprinkler line adjustments plus safety compliance",
      "Structured networking, server, and data cabling",
      "Complete hot/cold water supply and drainage plumbing lines",
    ],
    gallery: [
      {
        src: "/assets/img/in-pavilion-vault-1080.webp",
        alt: "Vaulted living room with integrated ambient lighting and concealed HVAC.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/work-house-of-verandahs-1080.webp",
        alt: "Warm evening architectural and interior lighting scheme across rooms.",
        width: 1080,
        height: 810,
      },
      {
        src: "/assets/img/wk-green-hills-1080.webp",
        alt: "Illuminated interior and poolside courtyard with coordinated MEP services.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04 / 08",
    name: "Custom Carpentry & Millwork",
    description:
      "Bespoke wardrobes, modular kitchens, reception desks, wall paneling, doors & storage units — fabricated in our workshop and assembled on-site.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F3EEE7",
    bed: "dept-interior",
    image: "/assets/img/in-tree-court-living-1080.webp",
    imageAlt:
      "Warm timber ceiling carpentry, custom wall joinery, and built-in living room millwork.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Carpentry & Millwork",
    scopeTitle: "Workshop Fabrication & On-Site Assembly",
    scopeItems: [
      "Bespoke wardrobes fabricated to millimeter accuracy in our Ahmedabad workshops",
      "Modular kitchens with integrated cabinetry and internal organizers",
      "Custom reception desks, executive tables, and architectural millwork counters",
      "Fluted, veneered, and solid-timber wall paneling",
      "Flush, solid-core, and custom-framed doors with concealed frames",
      "Built-in storage units assembled cleanly on-site",
    ],
    gallery: [
      {
        src: "/assets/img/in-spring-bedroom-1080.webp",
        alt: "Bespoke timber bedroom paneling, ceiling millwork, and built-in storage.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/learn-studio-1080.webp",
        alt: "Woodworking and custom joinery craftsmanship at the studio workshop.",
        width: 1080,
        height: 540,
      },
      {
        src: "/assets/img/ba3-after-1080.webp",
        alt: "Finished bedroom millwork with timber wall paneling and lit bedside niche.",
        width: 1080,
        height: 1920,
      },
    ],
  },
  {
    id: "surface-finishes",
    number: "05 / 08",
    name: "Surface Finishes",
    description:
      "Painting, polishing, veneer and laminate work, wallpaper, and specialized artisan wall textures.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F2F2F4",
    bed: "dept-styling",
    image: "/assets/img/in-pavilion-vault-1080.webp",
    imageAlt:
      "Vaulted living space showcasing fine plaster textures, tonal paintwork, and polished finishes.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Surface Finishes",
    scopeTitle: "Architectural Surface Finishes",
    scopeItems: [
      "Multi-coat architectural painting with dust-free surface preparation",
      "PU, melamine, and natural oil timber polishing",
      "Matched natural veneer and high-pressure laminate cladding",
      "Artisan wallpaper and acoustic textile wallcoverings",
      "Specialized artisan lime-plaster, micro-cement, and textured wall finishes",
    ],
    gallery: [
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Sample board showing veneers, textures, and surface finish combinations.",
        width: 1080,
        height: 503,
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Deep rich pigment wall finish framing a sculptural lighting focal point.",
        width: 1080,
        height: 1920,
      },
      {
        src: "/assets/img/dept3-styling-1080.webp",
        alt: "Tactile red wall finish complemented by brass fixtures.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "furniture-furnishings",
    number: "06 / 08",
    name: "Furniture & Soft Furnishings",
    description:
      "Sofas, workstations, chairs, beds, curtains, blinds, and rugs curated and scaled to complete every interior.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#EEF3F2",
    bed: "dept-styling",
    image: "/assets/img/st-green-hills-bed-1080.webp",
    imageAlt:
      "Canopy bed, layered sheer curtains, upholstered seating, and woven rugs opening to a garden.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Furniture & Furnishings",
    scopeTitle: "Furniture & Soft Furnishings",
    scopeItems: [
      "Custom sofas, lounge seating, and modular residential upholstery",
      "Ergonomic workstations, conference tables, and task chairs for offices",
      "Bespoke upholstered and timber beds across master and guest suites",
      "Motorized and manual curtains, sheer drapery, and architectural blinds",
      "Hand-knotted and custom-sized area rugs",
    ],
    gallery: [
      {
        src: "/assets/img/ba2-after-1080.webp",
        alt: "Living space finished with tailored sofas, rug, and floor-to-ceiling drapery.",
        width: 1080,
        height: 1920,
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Custom dining table and chairs framed by glazed garden views.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/in-spring-bedroom-1080.webp",
        alt: "Bedroom styled with timber bed frame and accent lounge chair.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "hardware-decor",
    number: "07 / 08",
    name: "Hardware, Appliances & Decor",
    description:
      "Door locks, hinges, kitchen appliances, sanitary fittings, signage, and final styling accessories.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F6F1EC",
    bed: "dept-styling",
    image: "/assets/img/dept3-styling-1080.webp",
    imageAlt:
      "Styled interior with brass hardware, decorative lighting, tableware, and floral accents.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Hardware & Decor",
    scopeTitle: "Hardware, Appliances & Styling Accessories",
    scopeItems: [
      "Architectural door locks, concealed hinges, handles, and soft-close systems",
      "Built-in kitchen appliances, hobs, ovens, chimneys, and utility equipment",
      "Luxury sanitary fittings, concealed cisterns, and bath fixtures",
      "Wayfinding, corporate branding, and architectural signage",
      "Final artwork placement, luminaires, and curated styling accessories",
    ],
    gallery: [
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Dining space fitted with sculptural brass chandelier and table accessories.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Entry hall showcasing custom door hardware and illuminated art niche.",
        width: 1080,
        height: 1920,
      },
      {
        src: "/assets/img/wk-green-palace-stair-1080.webp",
        alt: "Sculptural staircase finished with precision metal detailing and gallery styling.",
        width: 1080,
        height: 1623,
      },
    ],
  },
  {
    id: "management-handover",
    number: "08 / 08",
    name: "Project Management & Handover",
    description:
      "Site supervision, vendor orchestration, stage inspections, zero-snag closure, and occupation-ready handover.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F0F2F5",
    bed: "dept-architecture",
    image: "/assets/img/lens-photo-1080.webp",
    imageAlt:
      "Completed pavilion illuminated at blue hour, ready for final turnkey handover.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Turnkey Management",
    scopeTitle: "Site Supervision Through Final Handover",
    scopeItems: [
      "Dedicated daily site supervision by experienced engineers and project managers",
      "Unified multi-vendor scheduling, material logistics, and procurement coordination",
      "Stage-by-stage technical quality checks and milestone testing",
      "Comprehensive snag-list inspection and 100% defect clearance",
      "Industrial post-construction deep cleaning and move-in-ready final handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-ks-verandah-1080.webp",
        alt: "Completed courtyard hospitality space handed over for live operations.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/wk-spring-fields-1080.webp",
        alt: "Completed residence handed over with full lighting, millwork, and landscaping.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/wk-garden-pavilion-1080.webp",
        alt: "Finished pavilion reflecting over water following turnkey handover.",
        width: 1080,
        height: 720,
      },
    ],
  },
];

export const SELECTED_PROJECTS: FeaturedProject[] = [
  {
    slug: "ks-verandah",
    name: "K's Verandah",
    code: "KBP-131",
    href: "/projects",
    image: "/assets/img/wk-ks-verandah-1080.webp",
    alt: "Tables in a planted court beside a glass pavilion.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "the-spring-fields",
    name: "The Spring Fields",
    code: "KBP-088",
    href: "/projects",
    image: "/assets/img/wk-spring-fields-1080.webp",
    alt: "A timber house across the lawn at dusk, every room lit.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "eris-atrium",
    name: "Eris Atrium",
    code: "KBP-108",
    href: "/projects",
    image: "/assets/img/wk-green-palace-stair-1080.webp",
    alt: "A black stair curving up through a white hall.",
    width: 1080,
    height: 1623,
    fx: 0.5,
  },
  {
    slug: "house-of-verandahs",
    name: "House of Verandahs",
    code: "KBP-074",
    href: "/projects",
    image: "/assets/img/work-house-of-verandahs-1080.webp",
    alt: "A lit house across the lawn at night, deep verandahs glowing.",
    width: 1080,
    height: 810,
    fx: 0.5,
  },
  {
    slug: "green-hills",
    name: "Green Hills",
    code: "KBP-092",
    href: "/projects",
    image: "/assets/img/wk-green-hills-1080.webp",
    alt: "A long pool court lit at dusk, the house open on both sides.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "the-garden-pavilion-house",
    name: "The Garden Pavilion House",
    code: "KBP-073",
    href: "/projects",
    image: "/assets/img/wk-garden-pavilion-1080.webp",
    alt: "A pavilion across a still pool at dusk.",
    width: 1080,
    height: 720,
    fx: 0.45,
  },
];

export const REALTY_WORLDS: RealtyWorld[] = [
  {
    id: "mf",
    sectionId: "monkey-forest",
    theme: "mf",
    name: "Monkey Forest",
    line: "Sixty plots. One forest.",
    ctaLabel: "Book a visit",
    exploreHref: "/projects",
    image: "/assets/img/mf-lake-aerial-1080.webp",
    imageAlt:
      "The glass house on the lake at Monkey Forest from the air, forest all around.",
    imageWidth: 1080,
    imageHeight: 720,
  },
  {
    id: "zen",
    sectionId: "a-note-of-zen",
    theme: "zen",
    name: "A Note of Zen",
    line: "Honest, quiet, alive.",
    ctaLabel: "Pre-book a visit",
    exploreHref: "/projects",
    image: "/assets/img/zen-wedding-1080.webp",
    imageAlt:
      "From above: the long water at A Note of Zen filled with flowers for a wedding, guests seated on both sides.",
    imageWidth: 1080,
    imageHeight: 603,
  },
  {
    id: "mod",
    sectionId: "museum-of-dreams",
    theme: "mod",
    name: "Museum of Dreams",
    line: "Planted before it is built.",
    ctaLabel: "Book a viewing",
    exploreHref: "/projects",
    image: "/assets/img/mod-elevated-1080.webp",
    imageAlt:
      "Concept preview: raised homes and a pool among palms at Museum of Dreams.",
    imageWidth: 1080,
    imageHeight: 608,
    tag: "Concept preview",
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: "ba1",
    beforeSrc: "/assets/img/ba1-before-960.webp",
    beforeAlt: "A hall on site: bare walls, the marble floor just laid.",
    afterSrc: "/assets/img/ba1-after-1080.webp",
    afterAlt:
      "The same kind of hall handed over: a deep blue wall, a lit sculpture, the door.",
  },
  {
    id: "ba2",
    beforeSrc: "/assets/img/ba2-before-960.webp",
    beforeAlt: "A room on site: plaster, a window, marble underfoot.",
    afterSrc: "/assets/img/ba2-after-1080.webp",
    afterAlt: "A living room handed over: glass to the garden, sofas on a rug.",
  },
  {
    id: "ba3",
    beforeSrc: "/assets/img/ba3-before-960.webp",
    beforeAlt: "An empty room on site, the window framed in raw plaster.",
    afterSrc: "/assets/img/ba3-after-1080.webp",
    afterAlt: "A bedroom handed over: timber, a lit niche, a rug.",
  },
];

export const TURNKEY_DISCIPLINES: TurnkeyDiscipline[] = [
  {
    id: "space-planning",
    number: "01",
    title: "Pre-Construction & Material Curation",
    summary:
      "Site verification, budgeting, sampling, and scheduling prepared directly from architect-approved plans before work begins.",
    items: [
      "Site measurement & feasibility",
      "BOQ & cost estimation",
      "Material & finish sampling",
      "Project scheduling & phasing",
    ],
  },
  {
    id: "civil-structural",
    number: "02",
    title: "Civil & Structural Works",
    summary:
      "Foundational shell preparation shaping masonry, stone flooring, ceilings, partitions, and acoustic assemblies.",
    items: [
      "Masonry & structural alterations",
      "Stone, tile & timber flooring",
      "False ceilings",
      "Drywall & glass partitions",
      "Structural wall cladding & acoustics",
    ],
  },
  {
    id: "mep",
    number: "03",
    title: "MEP (Mechanical, Electrical & Plumbing)",
    summary:
      "Concealed engineering infrastructure integrated cleanly behind finished ceilings, walls, and millwork.",
    items: [
      "Electrical & concealed wiring",
      "Architectural lighting installation",
      "HVAC & ventilation",
      "Fire-fighting & sprinkler systems",
      "Data & structured cabling",
      "Plumbing & drainage",
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04",
    title: "Custom Carpentry & Millwork",
    summary:
      "Fabricated in our controlled Ahmedabad workshops for joinery accuracy and dry-fitted cleanly on site.",
    items: [
      "Wardrobes & built-in storage",
      "Modular kitchens",
      "Custom counters & reception desks",
      "Timber wall & ceiling joinery",
      "Flush & solid-core doors",
    ],
  },
  {
    id: "surface-finishes",
    number: "05",
    title: "Surface Finishes",
    summary:
      "Layered paint, timber, veneer, and artisan wall treatments applied for enduring visual depth.",
    items: [
      "Architectural painting",
      "Timber & PU polishing",
      "Veneer & laminate cladding",
      "Wallpaper & wallcoverings",
      "Lime-plaster & textured finishes",
    ],
  },
  {
    id: "furniture-furnishings",
    number: "06",
    title: "Furniture & Soft Furnishings",
    summary:
      "Bespoke and curated furniture, workplace seating, window treatments, and textiles proportioned to each interior.",
    items: [
      "Bespoke residential furniture",
      "Workstations & office seating",
      "Curtains, drapery & blinds",
      "Custom rugs & upholstery",
    ],
  },
  {
    id: "hardware-decor",
    number: "07",
    title: "Hardware, Appliances & Decor",
    summary:
      "Precision architectural hardware, integrated utilities, fixtures, and finishing decor installed for daily performance.",
    items: [
      "Architectural door hardware",
      "Built-in kitchen appliances",
      "Bath & sanitary fixtures",
      "Wayfinding & signage",
      "Lighting fixtures & decor",
    ],
  },
  {
    id: "management-handover",
    number: "08",
    title: "Project Management & Handover",
    summary:
      "Single-point accountability from daily site execution through zero-snag closure to occupation-ready completion.",
    items: [
      "Dedicated site supervision",
      "Vendor & logistics coordination",
      "Quality inspections & snag clearance",
      "Final detailing & handover",
    ],
  },
];

export const TURNKEY_SCOPES = [
  { value: "Full Turnkey Package", label: "Full Turnkey" },
  { value: "Pre-Construction & Material Curation", label: "Pre-Construction" },
  { value: "Civil & Structural Works", label: "Civil & Structural" },
  { value: "MEP (Mechanical, Electrical & Plumbing)", label: "MEP" },
  { value: "Custom Carpentry & Millwork", label: "Carpentry & Millwork" },
  { value: "Surface Finishes", label: "Surface Finishes" },
  { value: "Furniture & Soft Furnishings", label: "Furniture & Furnishings" },
  { value: "Hardware, Appliances & Decor", label: "Hardware & Decor" },
  { value: "Project Management & Handover", label: "Management & Handover" },
] as const;

export const CLIENTS_HEADER = {
  kicker: "Trusted Partnerships",
  title: "Enduring Client Partnerships",
  subtitle:
    "Built on repeat commissions and direct referrals from India's foremost corporations, developers, institutions, and architectural practices.",
} as const;

export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: "residential",
    number: "01",
    title: "Residential",
    image: "/assets/img/mf-lake-house-1080.webp",
    sectorTab: "residential",
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial",
    image: "/assets/img/ar-longview-1080.webp",
    sectorTab: "commercial",
  },
  {
    id: "hospitality",
    number: "03",
    title: "Hospitality",
    image: "/assets/img/wk-ks-verandah-1080.webp",
    sectorTab: "hospitality",
  },
  {
    id: "retail",
    number: "04",
    title: "Retail",
    image: "/assets/img/wk-green-hills-1080.webp",
    sectorTab: "retail",
  },
];

export const DESIGN_SCOPES = [
  { value: "Pre-Construction & Material Curation", label: "Pre-Construction" },
  { value: "Civil & Structural Works", label: "Civil & Structural" },
  { value: "MEP (Mechanical, Electrical & Plumbing)", label: "MEP" },
  { value: "Custom Carpentry & Millwork", label: "Carpentry & Millwork" },
  { value: "Surface Finishes", label: "Surface Finishes" },
  { value: "Furniture & Soft Furnishings", label: "Furniture & Furnishings" },
  { value: "Hardware, Appliances & Decor", label: "Hardware & Decor" },
  { value: "Project Management & Handover", label: "Management & Handover" },
] as const;

export const VISIT_PLACES: {
  value: VisitPlaceId;
  label: string;
  chipClass: string;
  name: string;
  email: string;
  whatsapp?: string;
}[] = [
  {
    value: "studio",
    label: "Oxygen, the studio",
    chipClass: "c-oxy",
    name: "Oxygen, the studio",
    email: "kbpinteriorprojects@gmail.com",
  },
  {
    value: "mf",
    label: "Monkey Forest",
    chipClass: "c-mf",
    name: "Monkey Forest",
    email: "kbpinteriorprojects@gmail.com",
    whatsapp: "919537418264",
  },
  {
    value: "zen",
    label: "A Note of Zen",
    chipClass: "c-zen",
    name: "A Note of Zen",
    email: "kbpinteriorprojects@gmail.com",
    whatsapp: "919537418264",
  },
  {
    value: "mod",
    label: "Museum of Dreams",
    chipClass: "c-mod",
    name: "Museum of Dreams",
    email: "kbpinteriorprojects@gmail.com",
    whatsapp: "919537418264",
  },
];

export const TURNKEY_BUDGETS = [
  { value: "Under 1 crore", label: "Under 1 cr" },
  { value: "1 to 3 crore", label: "1 to 3 cr" },
  { value: "3 to 5 crore", label: "3 to 5 cr" },
  { value: "Above 5 crore", label: "5 cr +" },
] as const;

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: "residential",
    code: "RES",
    title: "RESIDENTIAL",
    description:
      "Completed luxury villas, bungalows, apartments/penthouses, sample flats/experience centers, modular kitchens, and custom wardrobes.",
  },
  {
    id: "commercial",
    code: "COM",
    title: "COMMERCIAL",
    description:
      "Completed corporate offices, executive cabins, boardrooms, IT/co-working spaces, clinics/institutional fit-outs, and commercial workspaces.",
  },
  {
    id: "hospitality",
    code: "HSP",
    title: "HOSPITALITY",
    description:
      "Completed cafes, restaurants/lounges, bars, clubhouses, resorts, and permanent party plot / open-air venue infrastructure (like Aman Party Plot).",
  },
  {
    id: "retail",
    code: "RTL",
    title: "RETAIL",
    description:
      "Completed showrooms, flagship stores, jewelry/garment/eyewear/auto display spaces, and retail fixtures.",
  },
];

export const PROJECTS_CATALOG: ProjectRecord[] = [
  {
    slug: "ks-verandah",
    code: "KBP-131",
    title: "K's Verandah",
    sectorId: "hospitality",
    sectorCode: "HSP",
    sectorLabel: "Hospitality",
    location: "Ahmedabad",
    area: "14,500 sq. ft.",
    year: "2025",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/wk-ks-verandah-1080.webp",
    coverAlt: "Planted courtyard pavilion with glazed hospitality facade lit at dusk.",
    aspect: "wide",
    summary:
      "Glass-walled courtyard cafe and dining lounge uniting planted terraces with bespoke teak joinery and concealed environmental services.",
    brief:
      "Executed end-to-end as a turnkey hospitality commission, uniting civil stone paving, acoustic ceiling planes, dimmable warm luminaires, custom dining tables, and landscaped court transitions under single-point site delivery.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Furniture & Soft Furnishings",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-ks-verandah-1080.webp",
        alt: "K's Verandah planted courtyard pavilion at dusk",
        caption: "Plate 01 · Glazed pavilion opening into the planted court",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Bespoke dining tables and brass chandeliers overlooking garden pond",
        caption: "Plate 02 · Custom dining furniture and brass luminaire installation",
        tag: "Styling & MEP",
        span: "wide",
      },
      {
        src: "/assets/img/la-pavilion-court-1080.webp",
        alt: "Colonnaded hospitality perimeter and stone threshold",
        caption: "Plate 03 · Perimeter colonnade and outdoor paving alignment",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/ba2-after-1080.webp",
        alt: "Full-height sheer drapery and tailored lounge upholstery",
        caption: "Plate 04 · Linen drapery pockets and acoustic lounge seating",
        tag: "Styling & MEP",
        span: "tall",
      },
      {
        src: "/assets/img/in-tree-court-living-1080.webp",
        alt: "Teak soffit joinery and custom wall paneling",
        caption: "Plate 05 · Workshop-milled teak ceiling and perimeter paneling",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Material palette combining natural stone, timber veneers, and brass",
        caption: "Plate 06 · Curated veneer, brass hardware, and stone schedule",
        tag: "Millwork & Craft",
        span: "square",
      },
      {
        src: "/assets/img/la-tree-court-1080.webp",
        alt: "Shaded outdoor dining court nestled beneath mature trees",
        caption: "Plate 07 · Garden court hardscape and exterior hospitality glow",
        tag: "Interiors",
        span: "panorama",
      },
    ],
  },
  {
    slug: "eris-atrium",
    code: "KBP-108",
    title: "Eris Lifesciences Atrium",
    sectorId: "commercial",
    sectorCode: "COM",
    sectorLabel: "Commercial",
    location: "Ahmedabad",
    area: "42,000 sq. ft.",
    year: "2025",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/in-sun-hall-1080.webp",
    coverAlt: "Double-height marble foyer and sculptural stair hall.",
    aspect: "tall",
    summary:
      "Double-height corporate headquarters atrium, executive cabins, and acoustic boardrooms finished in monolithic stone.",
    brief:
      "Executed across multi-floor corporate offices and executive suites with book-matched stone flooring, concealed sprinkler and HVAC diffusers, custom veneered boardrooms, and architectural stair detailing.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "Hardware, Appliances & Decor",
    ],
    gallery: [
      {
        src: "/assets/img/in-sun-hall-1080.webp",
        alt: "Double-height marble headquarters foyer",
        caption: "Plate 01 · Main arrival hall with book-matched marble floor",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/lens-photo-1080.webp",
        alt: "Glazed corporate volume illuminated at blue hour",
        caption: "Plate 02 · Evening illumination and curtain-wall integration",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/dept3-interior-1080.webp",
        alt: "Minimalist executive dining hall with acoustic ceiling plane",
        caption: "Plate 03 · Executive dining gallery and recessed linear diffusers",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/wk-green-palace-stair-1080.webp",
        alt: "Sculptural curved staircase inside bright hall",
        caption: "Plate 04 · Fabricated helical stair and balustrade detailing",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/in-pavilion-vault-1080.webp",
        alt: "Soft vaulted reception lounge in warm lime plaster",
        caption: "Plate 05 · Acoustic ceiling vaulting and indirect grazing light",
        tag: "Styling & MEP",
        span: "wide",
      },
      {
        src: "/assets/img/cr-beams-1080.webp",
        alt: "Detailed site coordination prior to fabrication",
        caption: "Plate 06 · On-site coordination prior to workshop execution",
        tag: "Styling & MEP",
        span: "square",
      },
      {
        src: "/assets/img/ar-longview-1080.webp",
        alt: "Integrated corporate facade and landscape plaza",
        caption: "Plate 07 · Executive forecourt stone work and architectural massing",
        tag: "Interiors",
        span: "panorama",
      },
    ],
  },
  {
    slug: "house-of-verandahs",
    code: "KBP-074",
    title: "House of Verandahs",
    sectorId: "residential",
    sectorCode: "RES",
    sectorLabel: "Residential",
    location: "Shilaj, Ahmedabad",
    area: "28,000 sq. ft.",
    year: "2024",
    delivery: "Turnkey Contracting",
    coverImage: "/assets/img/work-house-of-verandahs-1080.webp",
    coverAlt: "Illuminated residence across manicured lawn with deep cantilevered verandahs.",
    aspect: "wide",
    summary:
      "Luxury private villa uniting factory-milled Burmese teak ceilings, modular kitchens, custom wardrobes, and stone verandahs.",
    brief:
      "Executed directly from architect-approved plans into factory-fabricated millwork, synchronized indirect cove lighting, motorized drapery pockets, and custom residential furniture across every living suite.",
    disciplines: [
      "Civil & Structural Works",
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "Furniture & Soft Furnishings",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/work-house-of-verandahs-1080.webp",
        alt: "House of Verandahs at dusk",
        caption: "Plate 01 · Illuminated deep verandahs opening onto the garden lawn",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/in-tree-court-living-1080.webp",
        alt: "Timber ceiling carpentry and custom living millwork",
        caption: "Plate 02 · Workshop-fabricated timber ceiling and living joinery",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/in-spring-bedroom-1080.webp",
        alt: "Master suite joinery and warm oak paneling",
        caption: "Plate 03 · Master suite wardrobe wall and concealed door frames",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/ba2-after-1080.webp",
        alt: "Tailored lounge upholstery and linen drapery",
        caption: "Plate 04 · Final soft furnishings, rugs, and garden glazing",
        tag: "Styling & MEP",
        span: "tall",
      },
      {
        src: "/assets/img/st-green-hills-bed-1080.webp",
        alt: "Four-poster solid teak bed and garden suite threshold",
        caption: "Plate 05 · Garden suite furniture assembly and sheer textiles",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Bespoke entrance alcove with sculpted brass lighting",
        caption: "Plate 06 · Artisan mineral paint finish and bronze fixtures",
        tag: "Millwork & Craft",
        span: "square",
      },
      {
        src: "/assets/img/oxygen-garden-1080.webp",
        alt: "Manicured garden facade viewed at twilight",
        caption: "Plate 07 · Integrated exterior lighting across landscape lawns",
        tag: "Architecture",
        span: "panorama",
      },
    ],
  },
  {
    slug: "torrent-campus",
    code: "KBP-119",
    title: "Torrent Corporate Wing",
    sectorId: "commercial",
    sectorCode: "COM",
    sectorLabel: "Commercial",
    location: "Gandhinagar",
    area: "65,000 sq. ft.",
    year: "2024",
    delivery: "Civil, MEP & Millwork",
    coverImage: "/assets/img/ar-longview-1080.webp",
    coverAlt: "Long-span corporate architectural facade and stone plazas.",
    aspect: "tall",
    summary:
      "Enterprise-scale corporate workspace delivering modular workstations, IT infrastructure, executive cabins, and mineral walls.",
    brief:
      "Managed phased vendor sequencing, bulk panel processing from our Gota Meldi Estate unit, structured server infrastructure, and zero-snag milestone handovers across operational wings.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Furniture & Soft Furnishings",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/ar-longview-1080.webp",
        alt: "Corporate campus architecture and masonry volumes",
        caption: "Plate 01 · Integrated corporate shell and landscape approach",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/dept3-interior-1080.webp",
        alt: "Minimalist executive dining and acoustic ceiling plane",
        caption: "Plate 02 · Executive dining hall and concealed linear HVAC",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/learn-studio-1080.webp",
        alt: "Collaborative executive worktables and timber storage",
        caption: "Plate 03 · Bulk panel processing and modular workstation wing",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/ba3-after-1080.webp",
        alt: "Precision wall panelling and recessed task luminaire detail",
        caption: "Plate 04 · Acoustic wall cladding and concealed data risers",
        tag: "Styling & MEP",
        span: "tall",
      },
      {
        src: "/assets/img/mod-elevated-1080.webp",
        alt: "Elevated timber deck overlooking campus landscape",
        caption: "Plate 05 · Outdoor break-out pavilion and structural steel deck",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Approved architectural veneer and stone palette",
        caption: "Plate 06 · Signed-off material board across veneers and metals",
        tag: "Millwork & Craft",
        span: "square",
      },
      {
        src: "/assets/img/dept3-architecture-1080.webp",
        alt: "Monolithic circulation gallery connecting corporate wings",
        caption: "Plate 07 · Clean mineral corridors and architectural glazing",
        tag: "Interiors",
        span: "panorama",
      },
    ],
  },
  {
    slug: "green-hills",
    code: "KBP-092",
    title: "Green Hills Auto & Display Showroom",
    sectorId: "retail",
    sectorCode: "RTL",
    sectorLabel: "Retail",
    location: "Ahmedabad",
    area: "34,000 sq. ft.",
    year: "2024",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/wk-green-hills-1080.webp",
    coverAlt: "Wide-span illuminated showroom pavilion fronting reflective pool court.",
    aspect: "wide",
    summary:
      "Flagship automotive and lifestyle showroom built around long-span display bays, precision stone floors, and bespoke fixtures.",
    brief:
      "Coordinated high-bay showroom lighting rigs, bespoke display fixtures, customer lounges, custom reception monoliths, and outdoor forecourt lighting with strict schedule adherence.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-green-hills-1080.webp",
        alt: "Green Hills illuminated flagship showroom complex",
        caption: "Plate 01 · Dual-wing showroom pavilion across reflecting water",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/ar-arched-aerial-1080.webp",
        alt: "Aerial showroom circulation and roof geometry",
        caption: "Plate 02 · Site master-plan execution and structural roofing",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/learn-studio-1080.webp",
        alt: "Workshop-milled consultation counters and cabinetry",
        caption: "Plate 03 · Factory joinery assembly and display console tables",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/wk-green-palace-stair-1080.webp",
        alt: "Double-height steel staircase connecting mezzanine galleries",
        caption: "Plate 04 · Structural stair fabrication and matte powder coating",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/la-green-hills-pond-1080.webp",
        alt: "Reflective courtyard water court framed by stone colonnade",
        caption: "Plate 05 · Forecourt civil grading and reflection water court",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/cr-beams-1080.webp",
        alt: "On-site coordination for long-span bay grid",
        caption: "Plate 06 · As-built bay layout and display lighting execution",
        tag: "Styling & MEP",
        span: "square",
      },
      {
        src: "/assets/img/dept3-landscape-1080.webp",
        alt: "Planted perimeter and external path lighting",
        caption: "Plate 07 · Turnkey landscape lighting and external stone aprons",
        tag: "Styling & MEP",
        span: "panorama",
      },
    ],
  },
  {
    slug: "nimaaya-sanctuary",
    code: "KBP-104",
    title: "Nimaaya Clinical Care Centre",
    sectorId: "commercial",
    sectorCode: "COM",
    sectorLabel: "Commercial",
    location: "Surat",
    area: "31,000 sq. ft.",
    year: "2024",
    delivery: "Turnkey Clinical Fit-Out",
    coverImage: "/assets/img/in-pavilion-vault-1080.webp",
    coverAlt: "Soft vaulted clinical waiting lounge in lime plaster and warm wood.",
    aspect: "wide",
    summary:
      "Clinical & institutional fit-out pairing anti-microbial lime-plaster surfaces with restorative calm and quiet acoustics.",
    brief:
      "Delivered sterile civil detailing, seamless medical-grade flooring, concealed nurse-call and HVAC routing, and soothing private care suites.",
    disciplines: [
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Surface Finishes",
      "Furniture & Soft Furnishings",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/in-pavilion-vault-1080.webp",
        alt: "Vaulted healthcare waiting hall",
        caption: "Plate 01 · Vaulted lounge with indirect grazing illumination",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/st-green-hills-bed-1080.webp",
        alt: "Daylit patient suite with custom timber bed and linen",
        caption: "Plate 02 · Recovery suite opening to planted court light",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/dept3-styling-1080.webp",
        alt: "Tactile brass fittings and textured mineral walls",
        caption: "Plate 03 · Warm pigment walls and architectural hardware",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/ba2-after-1080.webp",
        alt: "Calm acoustic waiting suite with natural fabrics",
        caption: "Plate 04 · Consultation salon with sound-absorbing textiles",
        tag: "Styling & MEP",
        span: "tall",
      },
      {
        src: "/assets/img/in-sun-hall-1080.webp",
        alt: "Natural light-filled clinical atrium and reception",
        caption: "Plate 05 · Seamless medical-grade marble floor and reception desk",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Anti-microbial finish swatches and warm veneer samples",
        caption: "Plate 06 · Certified hygiene surfaces and tonal linen palette",
        tag: "Millwork & Craft",
        span: "square",
      },
      {
        src: "/assets/img/la-pavilion-court-1080.webp",
        alt: "Restorative interior-to-garden court promenade",
        caption: "Plate 07 · Restorative courtyard walkway for patients and families",
        tag: "Architecture",
        span: "panorama",
      },
    ],
  },
  {
    slug: "the-spring-fields",
    code: "KBP-088",
    title: "The Spring Fields Residences",
    sectorId: "residential",
    sectorCode: "RES",
    sectorLabel: "Residential",
    location: "Sindhu Bhavan",
    area: "19,200 sq. ft.",
    year: "2023",
    delivery: "Workshop Millwork & Styling",
    coverImage: "/assets/img/wk-spring-fields-1080.webp",
    coverAlt: "Warm timber pavilion residence across evening garden.",
    aspect: "tall",
    summary:
      "Turnkey sample flat, modular kitchens, and custom bedroom wardrobes milled at our Shilaj workshop with fluted timber paneling.",
    brief:
      "Pre-fabricated every wardrobe, modular kitchen island, and concealed flush door frame at our Shilaj workshop prior to rapid, dust-controlled on-site assembly.",
    disciplines: [
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "Furniture & Soft Furnishings",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-spring-fields-1080.webp",
        alt: "Spring Fields timber residence at twilight",
        caption: "Plate 01 · Warm interior glow behind timber screens",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/in-spring-bedroom-1080.webp",
        alt: "Master suite with timber ceiling and custom wardrobes",
        caption: "Plate 02 · Shilaj workshop wardrobes and fluted wall paneling",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/st-green-hills-bed-1080.webp",
        alt: "Layered bedroom textiles and garden threshold",
        caption: "Plate 03 · Final soft furnishings, rugs, and sheer drapery",
        tag: "Styling & MEP",
        span: "wide",
      },
      {
        src: "/assets/img/ba3-after-1080.webp",
        alt: "Bespoke timber headboard alcove and recessed cove glow",
        caption: "Plate 04 · Workshop-fitted headboard joinery and art niche",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/in-tree-court-living-1080.webp",
        alt: "Main salon with exposed timber rafters and sliding glass",
        caption: "Plate 05 · Living pavilion opening to landscaped garden lawns",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/dept3-styling-1080.webp",
        alt: "Hand-selected decorative accessories and brass hardware",
        caption: "Plate 06 · Final handover styling, tableware, and ironmongery",
        tag: "Styling & MEP",
        span: "square",
      },
      {
        src: "/assets/img/mf-lake-house-1080.webp",
        alt: "Estate garden glass house glowing over turf lawns",
        caption: "Plate 07 · Auxiliary garden conservatory and external deck",
        tag: "Architecture",
        span: "panorama",
      },
    ],
  },
  {
    slug: "the-garden-pavilion-house",
    code: "KBP-073",
    title: "Garden Pavilion Bungalow",
    sectorId: "residential",
    sectorCode: "RES",
    sectorLabel: "Residential",
    location: "Sanand",
    area: "22,500 sq. ft.",
    year: "2023",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/wk-garden-pavilion-1080.webp",
    coverAlt: "Cantilevered private bungalow reflecting over calm evening pool.",
    aspect: "tall",
    summary:
      "Lakefront private bungalow and penthouse-grade residence uniting frameless glazing, custom kitchens, and monolithic stone.",
    brief:
      "Executed full civil grading, waterproofing, architectural lighting layouts, modular kitchen appliances integration, and move-in-ready deep cleaning.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-garden-pavilion-1080.webp",
        alt: "Garden Pavilion bungalow over still water",
        caption: "Plate 01 · Water-edge private bungalow at dusk",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/mf-lake-house-1080.webp",
        alt: "Glass lake pavilion surrounded by mature canopy",
        caption: "Plate 02 · Panoramic lakeside envelope and steel roof line",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/mf-lake-aerial-1080.webp",
        alt: "Aerial composition across water and wooded perimeter",
        caption: "Plate 03 · Waterfront civil grading and landscape integration",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/ba3-after-1080.webp",
        alt: "Warm veneered suite with lit art alcove",
        caption: "Plate 04 · Handover bedroom joinery and bedside illumination",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Lake-facing private dining hall and brass suspension lights",
        caption: "Plate 05 · Residence dining salon and concealed pantry millwork",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/la-green-hills-pond-1080.webp",
        alt: "Still reflecting pool and basalt stone coping details",
        caption: "Plate 06 · Waterproofed water body and natural stone coping",
        tag: "Styling & MEP",
        span: "square",
      },
      {
        src: "/assets/img/mod-elevated-1080.webp",
        alt: "Cantilevered deck overlooking private grove",
        caption: "Plate 07 · Evening exterior lounge deck and architectural lighting",
        tag: "Interiors",
        span: "panorama",
      },
    ],
  },
  {
    slug: "club-o7-hospitality",
    code: "KBP-122",
    title: "Club O7 Resort & Clubhouse",
    sectorId: "hospitality",
    sectorCode: "HSP",
    sectorLabel: "Hospitality",
    location: "Shela, Ahmedabad",
    area: "84,000 sq. ft.",
    year: "2025",
    delivery: "Full Turnkey Contracting",
    coverImage: "/assets/img/zen-wedding-1080.webp",
    coverAlt: "Expansive hospitality water court lined by stone colonnades.",
    aspect: "wide",
    summary:
      "Large-scale resort clubhouse, banquet bars, and signature dining lounges engineered for continuous high-footfall operations.",
    brief:
      "Balanced heavy-duty commercial acoustics, fire-fighting sprinkler compliance, kitchen utility plumbing, and rich decorative styling across banquets and lounges.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Surface Finishes",
      "Furniture & Soft Furnishings",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/zen-wedding-1080.webp",
        alt: "Hospitality water court at twilight",
        caption: "Plate 01 · Central reflection court and hospitality promenade",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/la-adobe-pond-1080.webp",
        alt: "Textured masonry walls meeting still water court",
        caption: "Plate 02 · Hand-finished facade plaster and external stone deck",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Signature dining gallery with custom seating",
        caption: "Plate 03 · Banquet lounge furniture and ambient chandeliers",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Deep-toned hospitality lounge arrival foyer",
        caption: "Plate 04 · Pigmented lime plaster foyer and custom console",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/in-pavilion-vault-1080.webp",
        alt: "Vaulted pre-function cocktail hall",
        caption: "Plate 05 · Acoustic ceiling vaulting and concealed sprinkler line",
        tag: "Styling & MEP",
        span: "wide",
      },
      {
        src: "/assets/img/dept3-styling-1080.webp",
        alt: "Bespoke hospitality bar styling and warm metal accents",
        caption: "Plate 06 · Final decor styling and hospitality bar fit-out",
        tag: "Styling & MEP",
        span: "square",
      },
      {
        src: "/assets/img/la-pavilion-court-1080.webp",
        alt: "Colonaded outdoor banquet colonnade illuminated at dusk",
        caption: "Plate 07 · Event perimeter lighting and durable granite paving",
        tag: "Interiors",
        span: "panorama",
      },
    ],
  },
  {
    slug: "aman-party-plot",
    code: "KBP-126",
    title: "Aman Party Plot & Open-Air Venue",
    sectorId: "hospitality",
    sectorCode: "HSP",
    sectorLabel: "Hospitality",
    location: "Ahmedabad",
    area: "72,000 sq. ft.",
    year: "2024",
    delivery: "Permanent Venue Infrastructure",
    coverImage: "/assets/img/la-pavilion-court-1080.webp",
    coverAlt: "Permanent stone colonnade and open-air event court illuminated at dusk.",
    aspect: "wide",
    summary:
      "Permanent party plot and open-air event infrastructure uniting stone colonnades, waterproofed greens, bridal suites, and high-load MEP.",
    brief:
      "Executed complete open-air venue infrastructure including permanent boundary pavilions, acoustic banquet dressing rooms, heavy-duty outdoor electrical distribution, pathway illumination, and landscape hardscaping.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/la-pavilion-court-1080.webp",
        alt: "Open-air party plot colonnade and illuminated lawn promenade",
        caption: "Plate 01 · Permanent colonnaded reception deck and lawn court",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/zen-wedding-1080.webp",
        alt: "Reflective water promenade set for evening ceremonies",
        caption: "Plate 02 · Central water spine and ceremonial seating terraces",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/la-adobe-pond-1080.webp",
        alt: "Masonry backdrop walls meeting granite stepways",
        caption: "Plate 03 · Lime-plaster boundary pavilions and granite steps",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Air-conditioned host and bridal lounge interior",
        caption: "Plate 04 · Permanent host dressing suite with warm gallery finishes",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/oxygen-garden-1080.webp",
        alt: "Manicured perimeter trees with recessed landscape uplighting",
        caption: "Plate 05 · Outdoor turf grading and perimeter tree uplighting",
        tag: "Styling & MEP",
        span: "wide",
      },
      {
        src: "/assets/img/la-tree-court-1080.webp",
        alt: "Shaded cocktail court beneath mature canopy",
        caption: "Plate 06 · Permanent cocktail court paving and timber canopies",
        tag: "Styling & MEP",
        span: "square",
      },
      {
        src: "/assets/img/dept3-landscape-1080.webp",
        alt: "Evening pathway beacons across open-air grounds",
        caption: "Plate 07 · Wayfinding bollards and heavy-duty event distribution",
        tag: "Architecture",
        span: "panorama",
      },
    ],
  },
  {
    slug: "rubamin-headquarters",
    code: "KBP-096",
    title: "Rubamin Corporate & Office Hub",
    sectorId: "commercial",
    sectorCode: "COM",
    sectorLabel: "Commercial",
    location: "Vadodara",
    area: "26,400 sq. ft.",
    year: "2023",
    delivery: "Civil, Timber Joinery & MEP",
    coverImage: "/assets/img/ar-house-of-the-sun-1080.webp",
    coverAlt: "Exposed brick and stone corporate courtyard warmed by afternoon sun.",
    aspect: "wide",
    summary:
      "Tactile brick-and-timber commercial offices integrating executive cabins, acoustic boardrooms, and networked IT workspaces.",
    brief:
      "Executed custom exposed-brick wall cladding, executive wood paneling, acoustic partition cabins, networked conference infrastructure, and architectural signage.",
    disciplines: [
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "Hardware, Appliances & Decor",
    ],
    gallery: [
      {
        src: "/assets/img/ar-house-of-the-sun-1080.webp",
        alt: "Sunlit masonry corporate courtyard",
        caption: "Plate 01 · Tactile brick envelope and shaded threshold",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/ar-brick-eave-1080.webp",
        alt: "Detailed cantilevered brick and window reveal",
        caption: "Plate 02 · Structural masonry detailing and window frames",
        tag: "Architecture",
        span: "wide",
      },
      {
        src: "/assets/img/learn-studio-1080.webp",
        alt: "Executive operations table and engineered acoustic panelling",
        caption: "Plate 03 · Boardroom timber joinery and integrated AV trunking",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Rich deep-pigment gallery wall and illuminated sculpture",
        caption: "Plate 04 · Final reception styling and signature lighting",
        tag: "Styling & MEP",
        span: "tall",
      },
      {
        src: "/assets/img/in-sun-hall-1080.webp",
        alt: "Double-height administrative foyer in stone and plaster",
        caption: "Plate 05 · Main lobby terrazzo and acoustic stair balustrade",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Brick, timber veneer, and oxidized metal hardware palette",
        caption: "Plate 06 · Material specification board for Vadodara office hub",
        tag: "Millwork & Craft",
        span: "square",
      },
      {
        src: "/assets/img/dept3-architecture-1080.webp",
        alt: "Shaded corporate veranda connecting executive suites",
        caption: "Plate 07 · Climate-buffered gallery and solar-shaded glazing",
        tag: "Interiors",
        span: "panorama",
      },
    ],
  },
  {
    slug: "navratna-flagship-showroom",
    code: "KBP-135",
    title: "Navratna Flagship Boutique & Display",
    sectorId: "retail",
    sectorCode: "RTL",
    sectorLabel: "Retail",
    location: "C.G. Road, Ahmedabad",
    area: "8,600 sq. ft.",
    year: "2025",
    delivery: "Turnkey Retail & Fixtures",
    coverImage: "/assets/img/dept3-styling-1080.webp",
    coverAlt: "Warm mineral-plaster retail gallery with bespoke brass display fixtures.",
    aspect: "wide",
    summary:
      "High-craft flagship retail showroom featuring custom brass vitrines, jewelry and eyewear display fixtures, and glare-free track optics.",
    brief:
      "Fabricated security-integrated jewellery & garment display millwork in our Shilaj workshop alongside specialized CRI-95 jewelry lighting, marble flooring, and VIP consultation salons.",
    disciplines: [
      "Pre-Construction & Material Curation",
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/dept3-styling-1080.webp",
        alt: "Flagship boutique salon with warm terracotta plaster and brass fittings",
        caption: "Plate 01 · Flagship salon with artisan plaster and brass hardware",
        tag: "Architecture",
        span: "hero",
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Illuminated retail focal plinth and bronze accent wall",
        caption: "Plate 02 · Feature display alcove with precision spot optics",
        tag: "Styling & MEP",
        span: "wide",
      },
      {
        src: "/assets/img/in-sun-hall-1080.webp",
        alt: "Monolithic marble arrival gallery with floating staircase",
        caption: "Plate 03 · Main showroom floor and VIP mezzanine ascent",
        tag: "Interiors",
        span: "wide",
      },
      {
        src: "/assets/img/cr-louvered-1080.webp",
        alt: "Retail fixture joinery and millwork detailing",
        caption: "Plate 04 · Millwork fixture fabrication prior to site assembly",
        tag: "Millwork & Craft",
        span: "tall",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Velvet display linings, brushed brass, and rare stone samples",
        caption: "Plate 05 · Retail showcase upholstery, veneers, and brass trim",
        tag: "Millwork & Craft",
        span: "wide",
      },
      {
        src: "/assets/img/dept3-interior-1080.webp",
        alt: "Private client consultation room overlooking courtyard",
        caption: "Plate 06 · Private viewing room with acoustic drapery pockets",
        tag: "Interiors",
        span: "square",
      },
      {
        src: "/assets/img/lens-photo-1080.webp",
        alt: "Illuminated glazed street facade at dusk",
        caption: "Plate 07 · Streetfront glazed facade and warm retail glow",
        tag: "Architecture",
        span: "panorama",
      },
    ],
  },
];
