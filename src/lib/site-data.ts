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
}

export type ProjectSectorId =
  | "pharma-healthcare"
  | "corporate-industrial"
  | "real-estate"
  | "hospitality-education";

export interface ProjectGalleryPlate {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectRecord {
  slug: string;
  code: string;
  title: string;
  sectorId: ProjectSectorId;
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
  { label: "Home", href: "#top" },
  { label: "About", href: "/about" },
  { label: "Departments", href: "#departments" },
  { label: "Projects", href: "/projects" },
  { label: "Realty", href: "#realty" },
  { label: "Construction", href: "#construction" },
  { label: "Clients", href: "#clients" },
  { label: "Visions", href: "https://hpad.co.in/visions/" },
  { label: "Learning", href: "#learning" },
  { label: "Oxygen", href: "#enquire" },
  { label: "Enquire", href: "#enquire", enquiryTab: "design" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Departments", href: "#departments" },
  { label: "Projects", href: "/projects" },
  { label: "Clients", href: "#clients" },
  { label: "Oxygen", href: "#enquire" },
  { label: "Art", href: "https://hpad.co.in/art.html" },
  { label: "Visions", href: "https://hpad.co.in/visions/" },
  { label: "Learning", href: "#learning" },
  { label: "Career", href: "https://hpad.co.in/career.html" },
  { label: "Contact", href: "#enquire" },
];

export const HERO_CONFIG = {
  photo: "/assets/img/kbp-hero-1600.webp",
  photoLg: "/assets/img/kbp-hero-2400.webp",
  photoPortrait: "/assets/img/kbp-hero-portrait-1080.webp",
  pencilColour: "/assets/img/kbp-hero-colour.webp",
  pencilLines: "/assets/img/kbp-hero-lines.webp",
  pencilColourSm: "/assets/img/kbp-hero-colour-1000.webp",
  pencilLinesSm: "/assets/img/kbp-hero-lines-1000.webp",
  svgDrawing: "/assets/img/kbp-hero-drawing.svg",
  aspect: 2417 / 1860,
  water: [0, 0, 0, 0] as [number, number, number, number],
  origin: [0.48, 0.44] as [number, number],
  alt: "KBP Interior illuminated courtyard pavilion at dusk with glazed studio facade and glowing architectural floorplan.",
  srHeading: "KBP Interior.",
  line1: "First, a drawing.",
  line2: "Then, a place to live.",
  touchHint: "Touch the photograph to see its drawing",
  intro:
    "Turnkey interior and exterior contracting in Ahmedabad, since 1971 — from space planning and technical drawings to custom millwork and final handover.",
  ctaLabel: "View projects",
  caption: "KBP Interior, studio & courtyard",
};

export const DEPARTMENTS: DepartmentData[] = [
  {
    id: "space-planning",
    number: "01 / 08",
    name: "Space Planning & Design",
    description:
      "Layout optimization, 2D/3D visualizations, material selection & detailed technical drawings — created in-house or with an external architect.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F4F9FD",
    bed: "dept-visions",
    image: "/assets/img/lens-drawing-1080.webp",
    imageAlt:
      "Architectural line drawing and spatial layout study for a contemporary pavilion.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Space Planning",
    scopeTitle: "Space Planning & Design Deliverables",
    scopeItems: [
      "Layout optimization for residential, corporate, healthcare, and hospitality spaces",
      "Photorealistic 2D/3D visualizations for clear pre-execution approval",
      "Material selection boards across stone, timber, veneers, textiles, and finishes",
      "Detailed technical drawings created in-house or executed in collaboration with an external architect",
    ],
    gallery: [
      {
        src: "/assets/img/vis-photo-3d-1080.webp",
        alt: "2D photography translated into a 3D spatial model on the studio screen.",
        width: 1080,
        height: 1920,
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Technical drawings paired with fabric swatches and a curated material board.",
        width: 1080,
        height: 503,
      },
      {
        src: "/assets/img/lens-photo-1080.webp",
        alt: "Completed pavilion realizing the spatial planning drawings at dusk.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "civil-structural",
    number: "02 / 08",
    name: "Civil & Structural Modifications",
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
      "Designer wallpaper and acoustic textile wallcoverings",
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
    name: "Loose Furniture & Soft Furnishings",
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
    scopeTitle: "Loose Furniture & Soft Furnishings",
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
      "Site supervision, vendor coordination, quality checks, snag-list clearance, deep cleaning, and final handover.",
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
    href: "/projects#ks-verandah",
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
    href: "/projects#the-spring-fields",
    image: "/assets/img/wk-spring-fields-1080.webp",
    alt: "A timber house across the lawn at dusk, every room lit.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "green-palace",
    name: "Green Palace",
    code: "KBP-108",
    href: "/projects#eris-atrium",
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
    href: "/projects#house-of-verandahs",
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
    href: "/projects#green-hills",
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
    href: "/projects#the-garden-pavilion-house",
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
    exploreHref: "https://hpad.co.in/monkey-forest",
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
    exploreHref: "https://hpad.co.in/a-note-of-zen/",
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
    exploreHref: "https://hpad.co.in/museum-of-dreams/",
    image: "/assets/img/mod-elevated-1080.webp",
    imageAlt:
      "Design visualisation: raised homes and a pool among palms at Museum of Dreams.",
    imageWidth: 1080,
    imageHeight: 608,
    tag: "Design visualisation",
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
    title: "Space Planning & Design",
    summary:
      "Created in-house or executed in collaboration with an external architect to establish spatial flow and buildable clarity.",
    items: [
      "Layout optimization",
      "2D/3D visualizations",
      "Material selection",
      "Detailed technical drawings",
    ],
  },
  {
    id: "civil-structural",
    number: "02",
    title: "Civil & Structural Modifications",
    summary:
      "Foundational shell preparation shaping surfaces, partitions, ceilings, and acoustic balance across every room.",
    items: [
      "Flooring (tiles, marble, wooden)",
      "False ceilings",
      "Drywall or glass partitions",
      "Wall cladding",
      "Acoustic paneling",
    ],
  },
  {
    id: "mep",
    number: "03",
    title: "MEP (Mechanical, Electrical & Plumbing)",
    summary:
      "Concealed engineering infrastructure integrated seamlessly behind finished ceilings, walls, and millwork.",
    items: [
      "Concealed wiring",
      "Lighting installation",
      "HVAC (air conditioning & ventilation)",
      "Fire-fighting / sprinkler adjustments",
      "Networking / data cabling",
      "Plumbing lines",
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04",
    title: "Custom Carpentry & Millwork",
    summary:
      "Fabricated in a controlled workshop for joinery accuracy and assembled cleanly on-site.",
    items: [
      "Bespoke wardrobes",
      "Modular kitchens",
      "Reception desks",
      "Wall paneling",
      "Doors",
      "Storage units",
    ],
  },
  {
    id: "surface-finishes",
    number: "05",
    title: "Surface Finishes",
    summary:
      "Layered paint, timber, veneer, and artisan wall treatments applied for lasting visual depth.",
    items: [
      "Painting",
      "Polishing",
      "Veneer / laminate work",
      "Wallpaper",
      "Specialized artisan wall textures",
    ],
  },
  {
    id: "furniture-furnishings",
    number: "06",
    title: "Loose Furniture & Soft Furnishings",
    summary:
      "Bespoke and curated furniture, seating, and textile layers proportioned to each space.",
    items: [
      "Sofas",
      "Workstations",
      "Chairs",
      "Beds",
      "Curtains",
      "Blinds",
      "Rugs",
    ],
  },
  {
    id: "hardware-decor",
    number: "07",
    title: "Hardware, Appliances & Decor",
    summary:
      "Precision architectural hardware, integrated utilities, and finishing accessories installed for daily use.",
    items: [
      "Door locks",
      "Hinges",
      "Kitchen appliances",
      "Sanitary fittings",
      "Signage",
      "Final styling accessories",
    ],
  },
  {
    id: "management-handover",
    number: "08",
    title: "Project Management & Handover",
    summary:
      "Single-point accountability from site execution through snag clearance to move-in-ready completion.",
    items: [
      "Site supervision",
      "Vendor coordination",
      "Quality checks",
      "Snag-list clearance",
      "Deep cleaning",
      "Final handover",
    ],
  },
];

export const TURNKEY_SCOPES = [
  { value: "Full Turnkey Package", label: "Full Turnkey" },
  { value: "Space Planning & Design", label: "Space Planning" },
  { value: "Civil & Structural Modifications", label: "Civil & Structural" },
  { value: "MEP (Mechanical, Electrical & Plumbing)", label: "MEP" },
  { value: "Custom Carpentry & Millwork", label: "Carpentry & Millwork" },
  { value: "Surface Finishes", label: "Surface Finishes" },
  { value: "Loose Furniture & Soft Furnishings", label: "Furniture & Furnishings" },
  { value: "Hardware, Appliances & Decor", label: "Hardware & Decor" },
  { value: "Project Management & Handover", label: "Management & Handover" },
] as const;

export const CLIENTS_HEADER = {
  kicker: "Trusted Partnerships",
  title: "Our Prestigious Clients & Associates",
  subtitle:
    "Much of our growth comes from repeat commissions and direct referrals from India's foremost corporations, developers, healthcare leaders, and architectural practices.",
} as const;

export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: "pharma-healthcare",
    number: "01",
    title: "Pharmaceuticals & Healthcare",
    image: "/assets/img/in-sun-hall-1080.webp",
  },
  {
    id: "corporate-industrial",
    number: "02",
    title: "Corporate, Automotive & Industrial",
    image: "/assets/img/ar-longview-1080.webp",
  },
  {
    id: "real-estate",
    number: "03",
    title: "Real Estate & Infrastructure",
    image: "/assets/img/mf-lake-house-1080.webp",
  },
  {
    id: "hospitality-education",
    number: "04",
    title: "Hospitality, Lifestyle & Education",
    image: "/assets/img/wk-ks-verandah-1080.webp",
  },
];

export const DESIGN_SCOPES = [
  { value: "Space Planning & Design", label: "Space Planning" },
  { value: "Civil & Structural Modifications", label: "Civil & Structural" },
  { value: "MEP (Mechanical, Electrical & Plumbing)", label: "MEP" },
  { value: "Custom Carpentry & Millwork", label: "Carpentry & Millwork" },
  { value: "Surface Finishes", label: "Surface Finishes" },
  { value: "Loose Furniture & Soft Furnishings", label: "Furniture & Furnishings" },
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
    email: "sales@kbpinterior.com",
  },
  {
    value: "mf",
    label: "Monkey Forest",
    chipClass: "c-mf",
    name: "Monkey Forest",
    email: "sales@kbpinterior.com",
    whatsapp: "919537418264",
  },
  {
    value: "zen",
    label: "A Note of Zen",
    chipClass: "c-zen",
    name: "A Note of Zen",
    email: "sales@kbpinterior.com",
    whatsapp: "919537418264",
  },
  {
    value: "mod",
    label: "Museum of Dreams",
    chipClass: "c-mod",
    name: "Museum of Dreams",
    email: "sales@kbpinterior.com",
    whatsapp: "919537418264",
  },
];

export const TURNKEY_BUDGETS = [
  { value: "Under 1 crore", label: "Under 1 cr" },
  { value: "1 to 3 crore", label: "1 to 3 cr" },
  { value: "3 to 5 crore", label: "3 to 5 cr" },
  { value: "Above 5 crore", label: "5 cr +" },
] as const;

export const PROJECTS_CATALOG: ProjectRecord[] = [
  {
    slug: "ks-verandah",
    code: "KBP-131",
    title: "K's Verandah",
    sectorId: "hospitality-education",
    sectorLabel: "Hospitality, Lifestyle & Education",
    location: "Ahmedabad",
    area: "14,500 sq. ft.",
    year: "2025",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/wk-ks-verandah-1080.webp",
    coverAlt: "Planted courtyard pavilion with glazed hospitality facade lit at dusk.",
    aspect: "wide",
    summary:
      "Glass-walled courtyard dining pavilion uniting outdoor planted terraces with bespoke teak joinery and concealed environmental services.",
    brief:
      "Executed end-to-end as a turnkey hospitality commission, uniting civil stone paving, acoustic ceiling planes, dimmable warm luminaires, custom dining tables, and landscaped court transitions under single-point site delivery.",
    disciplines: [
      "Space Planning & Design",
      "Civil & Structural Modifications",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Loose Furniture & Soft Furnishings",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-ks-verandah-1080.webp",
        alt: "K's Verandah planted courtyard pavilion at dusk",
        caption: "Plate 01 · Glazed pavilion opening into the planted court",
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Bespoke dining tables and brass chandeliers overlooking garden pond",
        caption: "Plate 02 · Custom dining furniture and brass luminaire installation",
      },
      {
        src: "/assets/img/la-pavilion-court-1080.webp",
        alt: "Colonnaded hospitality perimeter and stone threshold",
        caption: "Plate 03 · Perimeter colonnade and outdoor paving alignment",
      },
    ],
  },
  {
    slug: "eris-atrium",
    code: "KBP-108",
    title: "Eris Lifesciences Atrium",
    sectorId: "pharma-healthcare",
    sectorLabel: "Pharmaceuticals & Healthcare",
    location: "Ahmedabad",
    area: "42,000 sq. ft.",
    year: "2025",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/in-sun-hall-1080.webp",
    coverAlt: "Double-height marble foyer and sculptural stair hall.",
    aspect: "tall",
    summary:
      "Double-height pharmaceutical headquarters atrium engineered for acoustic calm, monolithic stone precision, and executive arrival.",
    brief:
      "Executed across multi-floor corporate offices and executive suites with book-matched stone flooring, concealed sprinkler and HVAC diffusers, custom veneered boardrooms, and architectural stair detailing.",
    disciplines: [
      "Space Planning & Design",
      "Civil & Structural Modifications",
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
      },
      {
        src: "/assets/img/wk-green-palace-stair-1080.webp",
        alt: "Sculptural curved staircase inside bright hall",
        caption: "Plate 02 · Fabricated helical stair and balustrade detailing",
      },
      {
        src: "/assets/img/lens-photo-1080.webp",
        alt: "Glazed corporate volume illuminated at blue hour",
        caption: "Plate 03 · Evening illumination and curtain-wall integration",
      },
    ],
  },
  {
    slug: "house-of-verandahs",
    code: "KBP-074",
    title: "House of Verandahs",
    sectorId: "real-estate",
    sectorLabel: "Real Estate & Infrastructure",
    location: "Shilaj, Ahmedabad",
    area: "28,000 sq. ft.",
    year: "2024",
    delivery: "Turnkey Contracting",
    coverImage: "/assets/img/work-house-of-verandahs-1080.webp",
    coverAlt: "Illuminated residence across manicured lawn with deep cantilevered verandahs.",
    aspect: "wide",
    summary:
      "Deep-shaded private residence uniting factory-milled Burmese teak ceilings with expansive natural stone verandahs and soft furnishings.",
    brief:
      "Translated technical architectural drawings directly into factory-fabricated millwork, synchronized indirect cove lighting, motorized drapery pockets, and custom residential furniture across every living suite.",
    disciplines: [
      "Civil & Structural Modifications",
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "Loose Furniture & Soft Furnishings",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/work-house-of-verandahs-1080.webp",
        alt: "House of Verandahs at dusk",
        caption: "Plate 01 · Illuminated deep verandahs opening onto the garden lawn",
      },
      {
        src: "/assets/img/in-tree-court-living-1080.webp",
        alt: "Timber ceiling carpentry and custom living millwork",
        caption: "Plate 02 · Workshop-fabricated timber ceiling and living joinery",
      },
      {
        src: "/assets/img/ba2-after-1080.webp",
        alt: "Tailored lounge upholstery and linen drapery",
        caption: "Plate 03 · Final soft furnishings, rugs, and garden glazing",
      },
    ],
  },
  {
    slug: "torrent-campus",
    code: "KBP-119",
    title: "Torrent Corporate Wing",
    sectorId: "pharma-healthcare",
    sectorLabel: "Pharmaceuticals & Healthcare",
    location: "Gandhinagar",
    area: "65,000 sq. ft.",
    year: "2024",
    delivery: "Civil, MEP & Millwork",
    coverImage: "/assets/img/ar-longview-1080.webp",
    coverAlt: "Long-span corporate architectural facade and stone plazas.",
    aspect: "tall",
    summary:
      "Enterprise-scale pharmaceutical office wing delivering precision modular workstations, data cabling, and clean mineral plaster walls.",
    brief:
      "Managed phased vendor sequencing, bulk panel processing from our Gota Meldi Estate unit, structured server infrastructure, and zero-snag milestone handovers across operational wings.",
    disciplines: [
      "Space Planning & Design",
      "Civil & Structural Modifications",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Loose Furniture & Soft Furnishings",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/ar-longview-1080.webp",
        alt: "Corporate campus architecture and masonry volumes",
        caption: "Plate 01 · Integrated corporate shell and landscape approach",
      },
      {
        src: "/assets/img/dept3-interior-1080.webp",
        alt: "Minimalist executive dining and acoustic ceiling plane",
        caption: "Plate 02 · Executive dining hall and concealed linear HVAC",
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Approved architectural veneer and stone palette",
        caption: "Plate 03 · Signed-off material board across veneers and metals",
      },
    ],
  },
  {
    slug: "green-hills",
    code: "KBP-092",
    title: "Green Hills Industrial Pavilion",
    sectorId: "corporate-industrial",
    sectorLabel: "Corporate, Automotive & Industrial",
    location: "Ahmedabad",
    area: "34,000 sq. ft.",
    year: "2024",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/wk-green-hills-1080.webp",
    coverAlt: "Wide-span illuminated pavilion fronting reflective pool court.",
    aspect: "wide",
    summary:
      "Executive showroom and engineering experience centre built around long-span steel geometry, precision stone floors, and warm lighting.",
    brief:
      "Coordinated high-bay MEP distributions, acoustic glass conference cabins, custom reception monoliths, and outdoor courtyard lighting with strict schedule adherence.",
    disciplines: [
      "Space Planning & Design",
      "Civil & Structural Modifications",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-green-hills-1080.webp",
        alt: "Green Hills illuminated courtyard complex",
        caption: "Plate 01 · Dual-wing experience pavilion across reflecting water",
      },
      {
        src: "/assets/img/ar-arched-aerial-1080.webp",
        alt: "Aerial courtyard circulation and roof geometry",
        caption: "Plate 02 · Site master-plan execution and structural roofing",
      },
      {
        src: "/assets/img/learn-studio-1080.webp",
        alt: "Workshop-milled timber desks and studio cabinetry",
        caption: "Plate 03 · Factory joinery assembly and worktable integration",
      },
    ],
  },
  {
    slug: "nimaaya-sanctuary",
    code: "KBP-104",
    title: "Nimaaya Women's Centre",
    sectorId: "pharma-healthcare",
    sectorLabel: "Pharmaceuticals & Healthcare",
    location: "Surat",
    area: "31,000 sq. ft.",
    year: "2024",
    delivery: "Turnkey Clinical Interior",
    coverImage: "/assets/img/in-pavilion-vault-1080.webp",
    coverAlt: "Soft vaulted clinical waiting lounge in lime plaster and warm wood.",
    aspect: "wide",
    summary:
      "Vaulted clinical care sanctuary pairing anti-microbial lime-plaster surfaces with restorative hospitality warmth and quiet acoustics.",
    brief:
      "Delivered sterile civil detailing, seamless medical-grade flooring, concealed nurse-call and HVAC routing, and soothing residential-grade suites.",
    disciplines: [
      "Civil & Structural Modifications",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Surface Finishes",
      "Loose Furniture & Soft Furnishings",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/in-pavilion-vault-1080.webp",
        alt: "Vaulted healthcare waiting hall",
        caption: "Plate 01 · Vaulted lounge with indirect grazing illumination",
      },
      {
        src: "/assets/img/st-green-hills-bed-1080.webp",
        alt: "Daylit patient suite with custom timber bed and linen",
        caption: "Plate 02 · Recovery suite opening to planted court light",
      },
      {
        src: "/assets/img/dept3-styling-1080.webp",
        alt: "Tactile brass fittings and textured mineral walls",
        caption: "Plate 03 · Warm pigment walls and architectural hardware",
      },
    ],
  },
  {
    slug: "the-spring-fields",
    code: "KBP-088",
    title: "The Spring Fields Estate",
    sectorId: "real-estate",
    sectorLabel: "Real Estate & Infrastructure",
    location: "Sindhu Bhavan",
    area: "19,200 sq. ft.",
    year: "2023",
    delivery: "Workshop Millwork & Styling",
    coverImage: "/assets/img/wk-spring-fields-1080.webp",
    coverAlt: "Warm timber pavilion residence across evening garden.",
    aspect: "tall",
    summary:
      "Turnkey sample estate and private clubhouse characterized by bespoke fluted timber paneling, artisanal wall textures, and garden suites.",
    brief:
      "Pre-fabricated every wardrobe, kitchen island, and concealed flush door frame at our Shilaj workshop prior to rapid, dust-controlled on-site assembly.",
    disciplines: [
      "Custom Carpentry & Millwork",
      "Surface Finishes",
      "Loose Furniture & Soft Furnishings",
      "Hardware, Appliances & Decor",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-spring-fields-1080.webp",
        alt: "Spring Fields timber pavilion at twilight",
        caption: "Plate 01 · Warm interior glow behind timber screens",
      },
      {
        src: "/assets/img/in-spring-bedroom-1080.webp",
        alt: "Master suite with timber ceiling and bespoke storage",
        caption: "Plate 02 · Shilaj workshop millwork and fluted wall paneling",
      },
      {
        src: "/assets/img/st-green-hills-bed-1080.webp",
        alt: "Layered bedroom textiles and garden threshold",
        caption: "Plate 03 · Final soft furnishings, rugs, and sheer drapery",
      },
    ],
  },
  {
    slug: "the-garden-pavilion-house",
    code: "KBP-073",
    title: "Garden Pavilion & Clubhouse",
    sectorId: "real-estate",
    sectorLabel: "Real Estate & Infrastructure",
    location: "Sanand",
    area: "22,500 sq. ft.",
    year: "2023",
    delivery: "Full Turnkey (01–08)",
    coverImage: "/assets/img/wk-garden-pavilion-1080.webp",
    coverAlt: "Cantilevered pavilion reflecting over calm evening pool.",
    aspect: "tall",
    summary:
      "Lakefront clubhouse and sample residence uniting frameless glazing with monolithic stone plinths and curated art niches.",
    brief:
      "Executed full civil grading, waterproofing, architectural lighting design, kitchen appliances integration, and move-in-ready deep cleaning.",
    disciplines: [
      "Space Planning & Design",
      "Civil & Structural Modifications",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Millwork",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/wk-garden-pavilion-1080.webp",
        alt: "Garden Pavilion over still water",
        caption: "Plate 01 · Water-edge clubhouse pavilion at dusk",
      },
      {
        src: "/assets/img/mf-lake-house-1080.webp",
        alt: "Glass lake pavilion surrounded by mature canopy",
        caption: "Plate 02 · Panoramic lakeside envelope and steel roof line",
      },
      {
        src: "/assets/img/ba3-after-1080.webp",
        alt: "Warm veneered suite with lit art alcove",
        caption: "Plate 03 · Handover interior joinery and bedside illumination",
      },
    ],
  },
  {
    slug: "club-o7-hospitality",
    code: "KBP-122",
    title: "Club O7 Hospitality Precinct",
    sectorId: "hospitality-education",
    sectorLabel: "Hospitality, Lifestyle & Education",
    location: "Shela, Ahmedabad",
    area: "84,000 sq. ft.",
    year: "2025",
    delivery: "Full Turnkey Contracting",
    coverImage: "/assets/img/zen-wedding-1080.webp",
    coverAlt: "Expansive hospitality water court lined by stone colonnades.",
    aspect: "wide",
    summary:
      "Large-scale hospitality banquet courts, guest suites, and signature dining lounges delivered for continuous high-footfall operations.",
    brief:
      "Balanced heavy-duty commercial acoustics, fire-fighting sprinkler compliance, kitchen utility plumbing, and rich decorative styling across banquets and lounges.",
    disciplines: [
      "Space Planning & Design",
      "Civil & Structural Modifications",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Surface Finishes",
      "Loose Furniture & Soft Furnishings",
      "Project Management & Handover",
    ],
    gallery: [
      {
        src: "/assets/img/zen-wedding-1080.webp",
        alt: "Hospitality water court at twilight",
        caption: "Plate 01 · Central reflection court and hospitality promenade",
      },
      {
        src: "/assets/img/la-adobe-pond-1080.webp",
        alt: "Textured masonry walls meeting still water court",
        caption: "Plate 02 · Hand-finished facade plaster and external stone deck",
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "Signature dining gallery with custom seating",
        caption: "Plate 03 · Banquet lounge furniture and ambient chandeliers",
      },
    ],
  },
  {
    slug: "rubamin-headquarters",
    code: "KBP-096",
    title: "Rubamin Corporate & Plant Hub",
    sectorId: "corporate-industrial",
    sectorLabel: "Corporate, Automotive & Industrial",
    location: "Vadodara",
    area: "26,400 sq. ft.",
    year: "2023",
    delivery: "Civil, Timber Joinery & MEP",
    coverImage: "/assets/img/ar-house-of-the-sun-1080.webp",
    coverAlt: "Exposed brick and stone corporate courtyard warmed by afternoon sun.",
    aspect: "wide",
    summary:
      "Tactile brick-and-timber corporate headquarters integrating industrial heritage with precision modern meeting suites.",
    brief:
      "Executed custom exposed-brick wall cladding, executive wood paneling, acoustic partition cabins, networked conference infrastructure, and architectural signage.",
    disciplines: [
      "Civil & Structural Modifications",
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
      },
      {
        src: "/assets/img/ar-brick-eave-1080.webp",
        alt: "Detailed cantilevered brick and window reveal",
        caption: "Plate 02 · Structural masonry detailing and window frames",
      },
      {
        src: "/assets/img/ba1-after-1080.webp",
        alt: "Rich deep-pigment gallery wall and illuminated sculpture",
        caption: "Plate 03 · Final reception styling and signature lighting",
      },
    ],
  },
];
