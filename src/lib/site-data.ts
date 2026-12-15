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

export interface ClientEntry {
  name: string;
  image: string;
  caption: string;
}

export interface ClientSector {
  id: string;
  number: string;
  title: string;
  clients: ClientEntry[];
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
  { label: "Projects", href: "#work" },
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
  { label: "Projects", href: "#work" },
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
    code: "HP-131",
    href: "https://hpad.co.in/projects.html#ks-verandah",
    image: "/assets/img/wk-ks-verandah-1080.webp",
    alt: "Tables in a planted court beside a glass pavilion.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "the-spring-fields",
    name: "The Spring Fields",
    code: "HP-8",
    href: "https://hpad.co.in/projects.html#the-spring-fields",
    image: "/assets/img/wk-spring-fields-1080.webp",
    alt: "A timber house across the lawn at dusk, every room lit.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "green-palace",
    name: "Green Palace",
    code: "HP-AAC",
    href: "https://hpad.co.in/projects.html#green-palace",
    image: "/assets/img/wk-green-palace-stair-1080.webp",
    alt: "A black stair curving up through a white hall.",
    width: 1080,
    height: 1623,
    fx: 0.5,
  },
  {
    slug: "house-of-verandahs",
    name: "House of Verandahs",
    code: "HP-74",
    href: "https://hpad.co.in/projects.html#house-of-verandahs",
    image: "/assets/img/work-house-of-verandahs-1080.webp",
    alt: "A lit house across the lawn at night, deep verandahs glowing.",
    width: 1080,
    height: 810,
    fx: 0.5,
  },
  {
    slug: "green-hills",
    name: "Green Hills",
    code: "HP-AAG",
    href: "https://hpad.co.in/projects.html#green-hills",
    image: "/assets/img/wk-green-hills-1080.webp",
    alt: "A long pool court lit at dusk, the house open on both sides.",
    width: 1080,
    height: 720,
    fx: 0.5,
  },
  {
    slug: "the-garden-pavilion-house",
    name: "The Garden Pavilion House",
    code: "HP-73",
    href: "https://hpad.co.in/projects.html#the-garden-pavilion-house",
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
    clients: [
      {
        name: "Eris Lifesciences",
        image: "/assets/img/in-sun-hall-1080.webp",
        caption: "Double-height corporate headquarters & marble foyer",
      },
      {
        name: "Lambda",
        image: "/assets/img/lens-photo-1080.webp",
        caption: "Glazed research pavilion illuminated at dusk",
      },
      {
        name: "Nimaaya Women's Centre for Health",
        image: "/assets/img/in-pavilion-vault-1080.webp",
        caption: "Vaulted clinical lounge & acoustic interior",
      },
      {
        name: "Advanced Diabetes Centre",
        image: "/assets/img/st-green-hills-bed-1080.webp",
        caption: "Daylit patient care suite & custom joinery",
      },
      {
        name: "Therapeutic Research",
        image: "/assets/img/wk-green-palace-stair-1080.webp",
        caption: "Sculptural stair atrium & precision finishes",
      },
      {
        name: "Claris",
        image: "/assets/img/wk-garden-pavilion-1080.webp",
        caption: "Corporate glass pavilion across water court",
      },
      {
        name: "Shiva",
        image: "/assets/img/dept3-interior-1080.webp",
        caption: "Integrated ceiling MEP & minimalist hall",
      },
      {
        name: "Torrent Pharma",
        image: "/assets/img/ar-longview-1080.webp",
        caption: "Monolithic campus architecture & executive wing",
      },
      {
        name: "Intas Pharmaceuticals",
        image: "/assets/img/work-house-of-verandahs-1080.webp",
        caption: "Illuminated corporate block & glazed verandahs",
      },
      {
        name: "Pharmachem",
        image: "/assets/img/in-tree-court-living-1080.webp",
        caption: "Custom timber ceiling & reception millwork",
      },
      {
        name: "Praveen Laboratories Pvt. Ltd.",
        image: "/assets/img/sty-materials-1080.webp",
        caption: "Technical material palette & cleanroom finishes",
      },
    ],
  },
  {
    id: "corporate-industrial",
    number: "02",
    title: "Corporate, Automotive & Industrial",
    clients: [
      {
        name: "JB Glass",
        image: "/assets/img/lens-drawing-1080.webp",
        caption: "Glazing elevation & precision spatial drawings",
      },
      {
        name: "Südpack",
        image: "/assets/img/ar-brick-eave-1080.webp",
        caption: "Masonry overhang & industrial office wing",
      },
      {
        name: "Papchem Pvt. Ltd.",
        image: "/assets/img/dept3-architecture-1080.webp",
        caption: "Industrial facility layout & turnkey fit-out",
      },
      {
        name: "Equinox Solutions",
        image: "/assets/img/vis-photo-3d-1080.webp",
        caption: "3D spatial coordination & workspace planning",
      },
      {
        name: "Kamakshi",
        image: "/assets/img/ba2-after-1080.webp",
        caption: "Executive lounge upholstery & glazing",
      },
      {
        name: "Torrel",
        image: "/assets/img/ba1-after-1080.webp",
        caption: "Rich pigment finishes & gallery illumination",
      },
      {
        name: "Jai",
        image: "/assets/img/learn-studio-1080.webp",
        caption: "In-house custom carpentry & timber joinery",
      },
      {
        name: "Mahindra",
        image: "/assets/img/wk-green-hills-1080.webp",
        caption: "Wide-span courtyard facility & showroom",
      },
      {
        name: "Hyundai",
        image: "/assets/img/ar-arched-aerial-1080.webp",
        caption: "Aerial bay planning & architectural canopy",
      },
      {
        name: "Kärcher",
        image: "/assets/img/in-sun-hall-1080.webp",
        caption: "Double-height technical experience centre",
      },
      {
        name: "Rubamin",
        image: "/assets/img/ar-house-of-the-sun-1080.webp",
        caption: "Daylit corporate headquarters & stone court",
      },
      {
        name: "Fakirsons",
        image: "/assets/img/dept3-styling-1080.webp",
        caption: "Executive cabin detailing & brass fixtures",
      },
      {
        name: "Vyara",
        image: "/assets/img/ba1-before-960.webp",
        caption: "Precision stone masonry & marble flooring",
      },
      {
        name: "Surfaces+",
        image: "/assets/img/sty-materials-1080.webp",
        caption: "Curated veneer, laminate & surface systems",
      },
      {
        name: "Waltz",
        image: "/assets/img/in-spring-bedroom-1080.webp",
        caption: "Acoustic timber paneling & bespoke storage",
      },
    ],
  },
  {
    id: "real-estate",
    number: "03",
    title: "Real Estate & Infrastructure",
    clients: [
      {
        name: "Qutone",
        image: "/assets/img/in-pavilion-vault-1080.webp",
        caption: "Vaulted ceramic experience gallery",
      },
      {
        name: "Zaveri Realty",
        image: "/assets/img/wk-spring-fields-1080.webp",
        caption: "Turnkey timber clubhouse & site lawns",
      },
      {
        name: "Saanvi Builders",
        image: "/assets/img/mod-elevated-1080.webp",
        caption: "Elevated residences & landscaped podiums",
      },
      {
        name: "Ahmedabad One",
        image: "/assets/img/wk-ks-verandah-1080.webp",
        caption: "Planted retail atrium & glazed arcade",
      },
      {
        name: "Dimore",
        image: "/assets/img/ba3-after-1080.webp",
        caption: "Turnkey show residence & bespoke millwork",
      },
      {
        name: "HN Safal",
        image: "/assets/img/work-house-of-verandahs-1080.webp",
        caption: "Residential clubhouse & deep verandahs",
      },
      {
        name: "Gala Infrastructure",
        image: "/assets/img/la-pavilion-court-1080.webp",
        caption: "Colonnaded development court & facade",
      },
      {
        name: "Goyal & Co.",
        image: "/assets/img/mf-lake-house-1080.webp",
        caption: "Lakefront glass pavilion & model villa",
      },
      {
        name: "Nirman",
        image: "/assets/img/ar-longview-1080.webp",
        caption: "Multi-block residential architecture & interior",
      },
      {
        name: "Applewoods",
        image: "/assets/img/la-tree-court-1080.webp",
        caption: "Tree-shaded township avenue & courtyard",
      },
      {
        name: "UB Heritage",
        image: "/assets/img/wk-green-palace-stair-1080.webp",
        caption: "Signature staircase hall & natural stone",
      },
      {
        name: "Ravi",
        image: "/assets/img/in-tree-court-living-1080.webp",
        caption: "Turnkey penthouse millwork & ceiling craft",
      },
    ],
  },
  {
    id: "hospitality-education",
    number: "04",
    title: "Hospitality, Lifestyle & Education",
    clients: [
      {
        name: "Tuck In",
        image: "/assets/img/st-pond-dining-1080.webp",
        caption: "Hospitality dining lounge & pond terrace",
      },
      {
        name: "XS Overland",
        image: "/assets/img/la-adobe-pond-1080.webp",
        caption: "Outdoor lifestyle pavilion & water court",
      },
      {
        name: "Eastin Hotel",
        image: "/assets/img/st-green-hills-bed-1080.webp",
        caption: "Turnkey guest suites & custom furnishings",
      },
      {
        name: "The Park Residency",
        image: "/assets/img/wk-ks-verandah-1080.webp",
        caption: "Courtyard hospitality dining & glass hall",
      },
      {
        name: "Club O7",
        image: "/assets/img/zen-wedding-1080.webp",
        caption: "Expansive hospitality event grounds & court",
      },
      {
        name: "Huber & Holly",
        image: "/assets/img/dept3-styling-1080.webp",
        caption: "Flagship café interior, lighting & styling",
      },
      {
        name: "Latitude",
        image: "/assets/img/dept3-interior-1080.webp",
        caption: "Fine dining hall, millwork & acoustic ceiling",
      },
      {
        name: "CEPT University",
        image: "/assets/img/ar-house-of-the-sun-1080.webp",
        caption: "Brick institutional wing & sunlit studio",
      },
      {
        name: "Proton Business School",
        image: "/assets/img/learn-studio-1080.webp",
        caption: "Acoustic lecture hall & timber joinery",
      },
      {
        name: "Tolani",
        image: "/assets/img/la-green-hills-pond-1080.webp",
        caption: "Academic campus pavilion & landscaped court",
      },
      {
        name: "Core",
        image: "/assets/img/in-spring-bedroom-1080.webp",
        caption: "Executive hostel & institutional suites",
      },
    ],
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
