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
  | "hardware-decor"
  | "management-handover";

export interface DepartmentData {
  id: string;
  icon?: DepartmentId;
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
  tag: "Civil & Shell" | "Interiors" | "Millwork & Craft" | "Styling & MEP";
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
  photo: "/images/hero/hero-atrium-1600.webp",
  photoLg: "/images/hero/hero-atrium-2400.webp",
  photo4k: "/images/hero/hero-atrium-3840.webp",
  photoPortrait: "/images/hero/hero-atrium-portrait-1080.webp",
  pencilColour: "/images/hero/hero-atrium-colour-1600.webp",
  pencilLines: "/images/hero/hero-atrium-lines-1600.webp",
  pencilColourSm: "/images/hero/hero-atrium-colour-1000.webp",
  pencilLinesSm: "/images/hero/hero-atrium-lines-1000.webp",
  svgDrawing: "/images/hero/hero-atrium-linework.svg",
  aspect: 16 / 9,
  water: [0, 0, 0, 0] as [number, number, number, number],
  origin: [0.5, 0.5] as [number, number],
  alt: "KBP Interior Projects symmetrical glass and steel atrium with timber slat ceilings and executive workspaces.",
  srHeading: "KBP Interior Projects.",
  line1: "Your issued drawings.",
  line2: "Built to endure.",
  touchHint: "Touch the photograph to reveal its linework",
  intro:
    "Turnkey interior and exterior contracting from Ahmedabad since 1971 — executing finalized drawings through in-house joinery and single-point handover.",
  ctaLabel: "View projects",
  caption: "KBP Interior Projects, atrium execution",
};

export const DEPARTMENTS: DepartmentData[] = [
  {
    id: "space-planning",
    number: "01 / 06",
    name: "Pre-Execution Review & Scheduling",
    description:
      "Physical site checks, material sample boards, and phased trade scheduling — executing directly from client-issued drawings.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F4F9FD",
    bed: "dept-visions",
    image: "/images/departments/design-analysis-materials.webp",
    imageAlt:
      "Curated stone, timber veneer, textile swatches, and finish sample board.",
    imageWidth: 1344,
    imageHeight: 756,
    enquireLabel: "Enquire about Pre-Execution Review",
    scopeTitle: "Pre-Execution & Readiness Deliverables",
    scopeItems: [
      "On-site inspection, readiness check, and execution feasibility review",
      "Physical sample boards featuring stone, timber, veneers, laminates, textiles, and hardware",
      "Phased project scheduling and coordination across site trades",
    ],
    gallery: [
      {
        src: "/images/departments/design-analysis-materials.webp",
        alt: "Fabric swatches, veneer selections, and finish samples prepared for client sign-off.",
        width: 1344,
        height: 756,
      },
      {
        src: "/images/departments/workshop-joinery-studio.webp",
        alt: "Material review and sample fabrication inside the Ahmedabad workshop.",
        width: 1344,
        height: 756,
      },
      {
        src: "/images/departments/handover-pavilion-dusk.webp",
        alt: "Completed pavilion executed from approved plans at dusk.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "civil-structural",
    number: "02 / 06",
    name: "Civil & Structural Works",
    description:
      "Flooring in tiles, marble & wood, false ceilings, drywall or glass partitions, wall cladding, and acoustic paneling.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F7F1EE",
    bed: "dept-architecture",
    image: "/images/departments/civil-marble-hall.webp",
    imageAlt:
      "Double-height interior hall with precision marble stone flooring, wall surfaces, and custom staircase.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Civil Works",
    scopeTitle: "Civil & Structural Modification Scope",
    scopeItems: [
      "Precision flooring installation across tiles, natural marble, and engineered or solid wood",
      "Multi-level gypsum, grid, and metal false ceilings",
      "Drywall partitions and acoustic-rated glass partition systems",
      "Structural wall cladding and specialized acoustic paneling",
    ],
    gallery: [
      {
        src: "/images/before-after/living-before.webp",
        alt: "Bare structural living room shell with grey cement plaster and exposed ceiling conduits.",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/before-after/office-before.webp",
        alt: "Unfinished commercial cabin shell with bare concrete column, perforated facade screen, and raw floor screed.",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/projects/torrent-campus-facade.webp",
        alt: "Finished built volumes with structural masonry and glazed facades.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "mep",
    number: "03 / 06",
    name: "MEP (Mechanical, Electrical & Plumbing)",
    description:
      "Plumbing line installation, concealed electrical wiring, networking cabling, lighting installation, HVAC installation, sanitary fittings, and fire-fighting sprinkler adjustments.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#EFF3E6",
    bed: "dept-interior",
    image: "/images/departments/mep-dining-hall.webp",
    imageAlt:
      "Interior dining hall featuring lighting, ceiling services integration, and stone flooring.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about MEP",
    scopeTitle: "Mechanical, Electrical & Plumbing Systems",
    scopeItems: [
      "Concealed electrical wiring, distribution boards, and load balancing",
      "General, ambient, and task lighting installation",
      "HVAC (air conditioning, ducting, and fresh-air ventilation)",
      "Fire-fighting and sprinkler line adjustments plus safety compliance",
      "Structured networking, server, and data cabling",
      "Complete hot/cold water supply, drainage plumbing lines, and sanitary fittings",
    ],
    gallery: [
      {
        src: "/images/departments/finishes-vaulted-lounge.webp",
        alt: "Vaulted living room with integrated ambient lighting and concealed HVAC.",
        width: 1080,
        height: 720,
      },
      {
        src: "/images/projects/house-of-verandahs-cover.webp",
        alt: "Warm evening ambient and interior lighting scheme across rooms.",
        width: 1080,
        height: 810,
      },
      {
        src: "/images/projects/green-hills-cover.webp",
        alt: "Illuminated interior and poolside courtyard with coordinated MEP services.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04 / 06",
    name: "Custom Carpentry & Workshop",
    description:
      "Bespoke wardrobes, modular kitchens, door hardware, built-in appliances & custom joinery — fabricated in our workshop and fitted on-site.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F3EEE7",
    bed: "dept-interior",
    image: "/images/departments/millwork-timber-living.webp",
    imageAlt:
      "Warm timber ceiling carpentry, custom wall joinery, and built-in living room workshop pieces.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Carpentry & Workshop",
    scopeTitle: "Workshop Fabrication, Hardware & On-Site Assembly",
    scopeItems: [
      "Bespoke wardrobes and built-in storage fabricated to millimeter tolerances in our Ahmedabad workshops",
      "Modular kitchens with integrated cabinetry, built-in appliances, and internal organizers",
      "Custom executive tables and heavy-duty counters",
      "Fluted, veneered, and solid-timber wall paneling plus flush and solid-core doors",
      "Door hardware, concealed hinges, locks, and soft-close systems",
      "Site signage and final fixture installation",
    ],
    gallery: [
      {
        src: "/images/departments/millwork-bedroom-joinery.webp",
        alt: "Bespoke timber bedroom paneling, ceiling millwork, and built-in storage.",
        width: 1080,
        height: 720,
      },
      {
        src: "/images/departments/workshop-joinery-studio.webp",
        alt: "Woodworking and custom joinery craftsmanship at the studio workshop.",
        width: 1344,
        height: 756,
      },
      {
        src: "/images/before-after/office-after.webp",
        alt: "Finished executive office with timber-veneer ceiling, sculpted pendant light, marble floor, and custom desk.",
        width: 1080,
        height: 1440,
      },
    ],
  },
  {
    id: "surface-finishes",
    number: "05 / 06",
    name: "Surface Finishes",
    description:
      "Painting, polishing, veneer and laminate work, wallpaper, and specialized artisan wall textures.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F2F2F4",
    bed: "dept-styling",
    image: "/images/departments/finishes-vaulted-lounge.webp",
    imageAlt:
      "Vaulted living space showcasing fine plaster textures, tonal paintwork, and polished finishes.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about Surface Finishes",
    scopeTitle: "Interior Surface Finishes",
    scopeItems: [
      "Multi-coat interior painting with dust-free surface preparation",
      "PU, melamine, and natural oil timber polishing",
      "Matched natural veneer and high-pressure laminate cladding",
      "Artisan wallpaper and acoustic textile wallcoverings",
      "Specialized artisan lime-plaster, micro-cement, and textured wall finishes",
    ],
    gallery: [
      {
        src: "/images/departments/design-analysis-materials.webp",
        alt: "Sample board showing veneers, textures, and surface finish combinations.",
        width: 1344,
        height: 756,
      },
      {
        src: "/images/before-after/showroom-after.webp",
        alt: "Finished showroom with curved gypsum ceiling, open-grid baffles, backlit display pods, and timber flooring.",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/departments/finishes-brass-detail.webp",
        alt: "Tactile red wall finish complemented by brass fixtures.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "management-handover",
    number: "06 / 06",
    name: "Project Management & Handover",
    description:
      "Site supervision, vendor orchestration, stage inspections, zero-snag closure, and occupation-ready handover.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F0F2F5",
    bed: "dept-architecture",
    image: "/images/departments/handover-pavilion-dusk.webp",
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
        src: "/images/projects/ks-verandah-cover.webp",
        alt: "Completed courtyard hospitality space handed over for live operations.",
        width: 1080,
        height: 720,
      },
      {
        src: "/images/projects/the-spring-fields-cover.webp",
        alt: "Completed residence handed over with full lighting, millwork, and landscaping.",
        width: 1080,
        height: 720,
      },
      {
        src: "/images/projects/garden-pavilion-cover.webp",
        alt: "Finished pavilion reflecting over water following turnkey handover.",
        width: 1080,
        height: 720,
      },
    ],
  },
];

export const SELECTED_PROJECTS: FeaturedProject[] = [
  {
    "slug": "palodia-farmhouse",
    "name": "Palodia Farmhouse",
    "code": "KBP-101",
    "href": "/projects/palodia-farmhouse",
    "image": "/images/projects/palodia-farmhouse/12.webp",
    "alt": "Teak-slat ceiling lounge opening through timber-framed glazing onto a courtyard pool.",
    "width": 1067,
    "height": 1600,
    "fx": 0.5
  },
  {
    "slug": "zaveri-corporate-house",
    "name": "Zaveri Corporate House",
    "code": "KBP-201",
    "href": "/projects/zaveri-corporate-house",
    "image": "/images/projects/zaveri-corporate-house/01.webp",
    "alt": "Symmetrical marble corporate lobby with timber-slat soffit, planters, and reflective water feature.",
    "width": 1280,
    "height": 960,
    "fx": 0.5
  },
  {
    "slug": "eastin-hotels",
    "name": "Eastin Hotels",
    "code": "KBP-301",
    "href": "/projects/eastin-hotels",
    "image": "/images/projects/eastin-hotels/05.webp",
    "alt": "Hotel lobby with gold coffered ceiling chandeliers, custom reception counter, and upholstered lounge seating.",
    "width": 1600,
    "height": 1067,
    "fx": 0.5
  },
  {
    "slug": "xylus-showroom",
    "name": "Xylus Showroom",
    "code": "KBP-401",
    "href": "/projects/xylus-showroom",
    "image": "/images/projects/xylus-showroom/01.webp",
    "alt": "Ergonomic seating showroom featuring sculpted wave ceilings, backlit display panels, and warm timber flooring.",
    "width": 1600,
    "height": 1067,
    "fx": 0.5
  },
  {
    "slug": "residence-70-2",
    "name": "70-2 Residence",
    "code": "KBP-102",
    "href": "/projects/residence-70-2",
    "image": "/images/projects/residence-70-2/01.webp",
    "alt": "Open living and dining space with tufted navy seating, statement ceiling lighting, and circular wall art.",
    "width": 1600,
    "height": 1077,
    "fx": 0.5
  },
  {
    "slug": "swati-trinity",
    "name": "Swati Trinity",
    "code": "KBP-202",
    "href": "/projects/swati-trinity",
    "image": "/images/projects/swati-trinity/02.webp",
    "alt": "Open-plan corporate workspace with terrazzo flooring, terracotta workstation dividers, and linear LED lighting.",
    "width": 1600,
    "height": 747,
    "fx": 0.5
  }
];

export const REALTY_WORLDS: RealtyWorld[] = [
  {
    id: "mf",
    sectionId: "residential-showcase",
    theme: "mf",
    name: "Residential Turnkey",
    line: "Precision fitouts delivered to schedule.",
    ctaLabel: "Request a visit",
    exploreHref: "/projects",
    image: "/images/projects/garden-pavilion-aerial.webp",
    imageAlt: "Completed residential pavilion surrounded by greenery.",
    imageWidth: 1080,
    imageHeight: 720,
  },
  {
    id: "zen",
    sectionId: "hospitality-showcase",
    theme: "zen",
    name: "Hospitality Execution",
    line: "Built for live operations.",
    ctaLabel: "Request a visit",
    exploreHref: "/projects",
    image: "/images/projects/club-o7-water-venue.webp",
    imageAlt: "Open-air hospitality venue with finished stone paving and lighting.",
    imageWidth: 1080,
    imageHeight: 603,
  },
  {
    id: "mod",
    sectionId: "commercial-showcase",
    theme: "mod",
    name: "Commercial Spaces",
    line: "Engineered in our workshops.",
    ctaLabel: "Request a visit",
    exploreHref: "/projects",
    image: "/images/projects/elevated-pavilion-exterior.webp",
    imageAlt: "Completed commercial pavilion exterior.",
    imageWidth: 1080,
    imageHeight: 608,
    tag: "Completed work",
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: "ba1",
    beforeSrc: "/images/before-after/living-before.webp",
    beforeAlt:
      "70-2 Residence bare shell: unfinished grey plaster walls, exposed ceiling conduits, raw doorway opening, and dusty concrete screed.",
    afterSrc: "/images/before-after/living-after.webp",
    afterAlt:
      "70-2 Residence handed over: fluted glass sliding door, tufted sectional sofa, patterned red rug, recessed spotlights, and finished ceiling.",
  },
  {
    id: "ba2",
    beforeSrc: "/images/before-after/office-before.webp",
    beforeAlt:
      "Zaveri Corporate House bare shell: raw concrete column, perforated screen window, exposed RCC ceiling with HVAC stubs, and unfinished blockwork.",
    afterSrc: "/images/before-after/office-after.webp",
    afterAlt:
      "Zaveri Corporate House handed over: timber-veneer ceiling, sculptural globe pendant, marble flooring, custom executive desk, and lounge seating.",
  },
  {
    id: "ba3",
    beforeSrc: "/images/before-after/showroom-before.webp",
    beforeAlt:
      "Xylus Showroom bare shell: open raw concrete corridor with sprinkler lines, exposed conduits, plastered side walls, and cement screed floor.",
    afterSrc: "/images/before-after/showroom-after.webp",
    afterAlt:
      "Xylus Showroom handed over: curved drop ceiling with black open-grid baffles, backlit display booths, ergonomic seating, and timber-plank flooring.",
  },
];

export const TURNKEY_DISCIPLINES: TurnkeyDiscipline[] = [
  {
    id: "space-planning",
    number: "01",
    title: "Pre-Execution Review & Scheduling",
    summary:
      "Sampling, site readiness checks, and trade scheduling prepared directly from client-issued drawings before work begins.",
    items: [
      "Site readiness & drawing check",
      "Material & finish sample boards",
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
      "Concealed engineering infrastructure integrated cleanly behind finished ceilings, walls, and workshop joinery.",
    items: [
      "Electrical & concealed wiring",
      "General, ambient & task lighting",
      "HVAC & ventilation",
      "Fire-fighting & sprinkler systems",
      "Data & structured cabling",
      "Plumbing, drainage & sanitary fittings",
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04",
    title: "Custom Carpentry & Workshop",
    summary:
      "Fabricated in our controlled Ahmedabad workshops with precision hardware and integrated appliances, then fitted cleanly on site.",
    items: [
      "Wardrobes & built-in storage",
      "Modular kitchens & appliances",
      "Custom counters",
      "Timber wall & ceiling joinery",
      "Flush & solid-core doors",
      "Door hardware & signage",
    ],
  },
  {
    id: "surface-finishes",
    number: "05",
    title: "Surface Finishes",
    summary:
      "Layered paint, timber, veneer, and artisan wall treatments applied for enduring visual depth.",
    items: [
      "Interior painting",
      "Timber & PU polishing",
      "Veneer & laminate cladding",
      "Wallpaper & wallcoverings",
      "Lime-plaster & textured finishes",
    ],
  },
  {
    id: "management-handover",
    number: "06",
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
  { value: "Pre-Execution Review & Scheduling", label: "Pre-Execution Review" },
  { value: "Civil & Structural Works", label: "Civil & Structural" },
  { value: "MEP (Mechanical, Electrical & Plumbing)", label: "MEP" },
  { value: "Custom Carpentry & Workshop", label: "Carpentry & Workshop" },
  { value: "Surface Finishes", label: "Surface Finishes" },
  { value: "Project Management & Handover", label: "Management & Handover" },
] as const;

export const CLIENTS_HEADER = {
  kicker: "Trusted Partnerships",
  title: "Enduring Client Partnerships",
  subtitle:
    "Built on repeat projects and direct referrals from India's foremost corporations, developers, institutions, and project partners.",
} as const;

export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: "residential",
    number: "01",
    title: "Residential",
    image: "/images/sections/interlude-lake-pavilion-1080.webp",
    sectorTab: "residential",
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial",
    image: "/images/projects/torrent-campus-facade.webp",
    sectorTab: "commercial",
  },
  {
    id: "hospitality",
    number: "03",
    title: "Hospitality",
    image: "/images/projects/ks-verandah-cover.webp",
    sectorTab: "hospitality",
  },
  {
    id: "retail",
    number: "04",
    title: "Retail",
    image: "/images/projects/green-hills-cover.webp",
    sectorTab: "retail",
  },
];

export const DESIGN_SCOPES = [
  { value: "Pre-Execution Review & Scheduling", label: "Pre-Execution Review" },
  { value: "Civil & Structural Works", label: "Civil & Structural" },
  { value: "MEP (Mechanical, Electrical & Plumbing)", label: "MEP" },
  { value: "Custom Carpentry & Workshop", label: "Carpentry & Workshop" },
  { value: "Surface Finishes", label: "Surface Finishes" },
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
    label: "KBP Interior Projects — Head Office",
    chipClass: "c-oxy",
    name: "KBP Interior Projects — Head Office",
    email: "kbpinteriorprojects@gmail.com",
    whatsapp: "919898087683",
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
    "slug": "palodia-farmhouse",
    "code": "KBP-101",
    "title": "Palodia Farmhouse",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Full Turnkey Scope",
    "year": "2025",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/palodia-farmhouse/12.webp",
    "coverAlt": "Teak-slat ceiling lounge opening through timber-framed glazing onto a courtyard pool.",
    "aspect": "wide",
    "summary": "Private farmhouse uniting timber-slat ceilings, monolithic stone flooring, fluted wall paneling, and indoor-outdoor courtyard glazing.",
    "brief": "Delivered as a full turnkey residence from client-issued drawings, integrating stone flooring, fluted solid-wood joinery, concealed lighting and HVAC, custom bedrooms, and glazed poolside lounge pavilions under single-point accountability.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/palodia-farmhouse/12.webp",
        "alt": "Teak-slat ceiling lounge opening through timber-framed glazing onto a courtyard pool.",
        "caption": "Plate 01 · Palodia Farmhouse — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/palodia-farmhouse/01.webp",
        "alt": "Palodia Farmhouse — residential interior view 02",
        "caption": "Plate 02 · Palodia Farmhouse — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/palodia-farmhouse/02.webp",
        "alt": "Palodia Farmhouse — residential interior view 03",
        "caption": "Plate 03 · Palodia Farmhouse — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/03.webp",
        "alt": "Palodia Farmhouse — residential interior view 04",
        "caption": "Plate 04 · Palodia Farmhouse — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/palodia-farmhouse/04.webp",
        "alt": "Palodia Farmhouse — residential interior view 05",
        "caption": "Plate 05 · Palodia Farmhouse — Residential interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/palodia-farmhouse/05.webp",
        "alt": "Palodia Farmhouse — residential interior view 06",
        "caption": "Plate 06 · Palodia Farmhouse — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/06.webp",
        "alt": "Palodia Farmhouse — residential interior view 07",
        "caption": "Plate 07 · Palodia Farmhouse — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/07.webp",
        "alt": "Palodia Farmhouse — residential interior view 08",
        "caption": "Plate 08 · Palodia Farmhouse — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/palodia-farmhouse/08.webp",
        "alt": "Palodia Farmhouse — residential interior view 09",
        "caption": "Plate 09 · Palodia Farmhouse — Residential interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/09.webp",
        "alt": "Palodia Farmhouse — residential interior view 10",
        "caption": "Plate 10 · Palodia Farmhouse — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/10.webp",
        "alt": "Palodia Farmhouse — residential interior view 11",
        "caption": "Plate 11 · Palodia Farmhouse — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/11.webp",
        "alt": "Palodia Farmhouse — residential interior view 12",
        "caption": "Plate 12 · Palodia Farmhouse — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "zaveri-corporate-house",
    "code": "KBP-201",
    "title": "Zaveri Corporate House",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Ahmedabad",
    "area": "Full Turnkey Scope",
    "year": "2026",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/zaveri-corporate-house/01.webp",
    "coverAlt": "Symmetrical marble corporate lobby with timber-slat soffit, planters, and reflective water feature.",
    "aspect": "wide",
    "summary": "Multi-level corporate headquarters combining marble arrival lobbies, panoramic glass boardrooms, custom workstations, and timber-slat ceilings.",
    "brief": "Complete commercial turnkey execution featuring precision stone flooring, acoustic glazed cabins, linear timber soffits, concealed electrical and HVAC coordination, executive workstations, and final handover.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/zaveri-corporate-house/01.webp",
        "alt": "Symmetrical marble corporate lobby with timber-slat soffit, planters, and reflective water feature.",
        "caption": "Plate 01 · Zaveri Corporate House — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/02.webp",
        "alt": "Zaveri Corporate House — commercial interior view 02",
        "caption": "Plate 02 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/03.webp",
        "alt": "Zaveri Corporate House — commercial interior view 03",
        "caption": "Plate 03 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/04.webp",
        "alt": "Zaveri Corporate House — commercial interior view 04",
        "caption": "Plate 04 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/05.webp",
        "alt": "Zaveri Corporate House — commercial interior view 05",
        "caption": "Plate 05 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/06.webp",
        "alt": "Zaveri Corporate House — commercial interior view 06",
        "caption": "Plate 06 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/07.webp",
        "alt": "Zaveri Corporate House — commercial interior view 07",
        "caption": "Plate 07 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/08.webp",
        "alt": "Zaveri Corporate House — commercial interior view 08",
        "caption": "Plate 08 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/09.webp",
        "alt": "Zaveri Corporate House — commercial interior view 09",
        "caption": "Plate 09 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/10.webp",
        "alt": "Zaveri Corporate House — commercial interior view 10",
        "caption": "Plate 10 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/11.webp",
        "alt": "Zaveri Corporate House — commercial interior view 11",
        "caption": "Plate 11 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/12.webp",
        "alt": "Zaveri Corporate House — commercial interior view 12",
        "caption": "Plate 12 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/13.webp",
        "alt": "Zaveri Corporate House — commercial interior view 13",
        "caption": "Plate 13 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/14.webp",
        "alt": "Zaveri Corporate House — commercial interior view 14",
        "caption": "Plate 14 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/15.webp",
        "alt": "Zaveri Corporate House — commercial interior view 15",
        "caption": "Plate 15 · Zaveri Corporate House — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "eastin-hotels",
    "code": "KBP-301",
    "title": "Eastin Hotels",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Hospitality Fitout",
    "year": "2014",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/eastin-hotels/05.webp",
    "coverAlt": "Hotel lobby with gold coffered ceiling chandeliers, custom reception counter, and upholstered lounge seating.",
    "aspect": "wide",
    "summary": "Full-service hotel interiors encompassing the arrival lobby, dining hall, guest corridors, and executive suites with warm timber and stone finishes.",
    "brief": "Turnkey hospitality interior contracting covering custom reception millwork, coffered ceiling lighting bays, acoustic room partitions, timber veneer paneling, plumbing and electrical services, and guestroom cabinetry.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/eastin-hotels/05.webp",
        "alt": "Hotel lobby with gold coffered ceiling chandeliers, custom reception counter, and upholstered lounge seating.",
        "caption": "Plate 01 · Eastin Hotels — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/eastin-hotels/01.webp",
        "alt": "Eastin Hotels — hospitality interior view 02",
        "caption": "Plate 02 · Eastin Hotels — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/02.webp",
        "alt": "Eastin Hotels — hospitality interior view 03",
        "caption": "Plate 03 · Eastin Hotels — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/eastin-hotels/03.webp",
        "alt": "Eastin Hotels — hospitality interior view 04",
        "caption": "Plate 04 · Eastin Hotels — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/04.webp",
        "alt": "Eastin Hotels — hospitality interior view 05",
        "caption": "Plate 05 · Eastin Hotels — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/06.webp",
        "alt": "Eastin Hotels — hospitality interior view 06",
        "caption": "Plate 06 · Eastin Hotels — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/07.webp",
        "alt": "Eastin Hotels — hospitality interior view 07",
        "caption": "Plate 07 · Eastin Hotels — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/eastin-hotels/08.webp",
        "alt": "Eastin Hotels — hospitality interior view 08",
        "caption": "Plate 08 · Eastin Hotels — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "xylus-showroom",
    "code": "KBP-401",
    "title": "Xylus Showroom",
    "sectorId": "retail",
    "sectorCode": "RTL",
    "sectorLabel": "Retail",
    "location": "Ahmedabad",
    "area": "Showroom Fitout",
    "year": "2025",
    "delivery": "Turnkey Retail (01–06)",
    "coverImage": "/images/projects/xylus-showroom/01.webp",
    "coverAlt": "Ergonomic seating showroom featuring sculpted wave ceilings, backlit display panels, and warm timber flooring.",
    "aspect": "wide",
    "summary": "Modern ergonomic seating showroom featuring sculpted ceiling waves, backlit product plinths, open grid soffits, and tailored consultation bays.",
    "brief": "Executed directly from client-issued retail drawings, combining curved gypsum ceilings, black metal open-grid baffles, illuminated acrylic display partitions, timber-look flooring, and seamless MEP integration.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/xylus-showroom/01.webp",
        "alt": "Ergonomic seating showroom featuring sculpted wave ceilings, backlit display panels, and warm timber flooring.",
        "caption": "Plate 01 · Xylus Showroom — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/xylus-showroom/02.webp",
        "alt": "Xylus Showroom — retail interior view 02",
        "caption": "Plate 02 · Xylus Showroom — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/xylus-showroom/03.webp",
        "alt": "Xylus Showroom — retail interior view 03",
        "caption": "Plate 03 · Xylus Showroom — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/xylus-showroom/04.webp",
        "alt": "Xylus Showroom — retail interior view 04",
        "caption": "Plate 04 · Xylus Showroom — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/xylus-showroom/05.webp",
        "alt": "Xylus Showroom — retail interior view 05",
        "caption": "Plate 05 · Xylus Showroom — Retail interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/xylus-showroom/06.webp",
        "alt": "Xylus Showroom — retail interior view 06",
        "caption": "Plate 06 · Xylus Showroom — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/xylus-showroom/07.webp",
        "alt": "Xylus Showroom — retail interior view 07",
        "caption": "Plate 07 · Xylus Showroom — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/xylus-showroom/08.webp",
        "alt": "Xylus Showroom — retail interior view 08",
        "caption": "Plate 08 · Xylus Showroom — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/xylus-showroom/09.webp",
        "alt": "Xylus Showroom — retail interior view 09",
        "caption": "Plate 09 · Xylus Showroom — Retail interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/xylus-showroom/10.webp",
        "alt": "Xylus Showroom — retail interior view 10",
        "caption": "Plate 10 · Xylus Showroom — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "residence-70-2",
    "code": "KBP-102",
    "title": "70-2 Residence",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Full Turnkey Scope",
    "year": "2025",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/residence-70-2/01.webp",
    "coverAlt": "Open living and dining space with tufted navy seating, statement ceiling lighting, and circular wall art.",
    "aspect": "wide",
    "summary": "Contemporary residence pairing seamless grey flooring, bespoke timber study joinery, fluted paneling, and layered ambient lighting.",
    "brief": "Executed from finalized drawings with precision floor finishes, bespoke solid-wood storage and study walls, custom wallpapered suites, concealed lighting and AC coordination, and clean site handover.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/residence-70-2/01.webp",
        "alt": "Open living and dining space with tufted navy seating, statement ceiling lighting, and circular wall art.",
        "caption": "Plate 01 · 70-2 Residence — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/residence-70-2/02.webp",
        "alt": "70-2 Residence — residential interior view 02",
        "caption": "Plate 02 · 70-2 Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/residence-70-2/03.webp",
        "alt": "70-2 Residence — residential interior view 03",
        "caption": "Plate 03 · 70-2 Residence — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/04.webp",
        "alt": "70-2 Residence — residential interior view 04",
        "caption": "Plate 04 · 70-2 Residence — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/05.webp",
        "alt": "70-2 Residence — residential interior view 05",
        "caption": "Plate 05 · 70-2 Residence — Residential interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/residence-70-2/06.webp",
        "alt": "70-2 Residence — residential interior view 06",
        "caption": "Plate 06 · 70-2 Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/07.webp",
        "alt": "70-2 Residence — residential interior view 07",
        "caption": "Plate 07 · 70-2 Residence — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/08.webp",
        "alt": "70-2 Residence — residential interior view 08",
        "caption": "Plate 08 · 70-2 Residence — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/residence-70-2/09.webp",
        "alt": "70-2 Residence — residential interior view 09",
        "caption": "Plate 09 · 70-2 Residence — Residential interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/10.webp",
        "alt": "70-2 Residence — residential interior view 10",
        "caption": "Plate 10 · 70-2 Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/11.webp",
        "alt": "70-2 Residence — residential interior view 11",
        "caption": "Plate 11 · 70-2 Residence — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "swati-trinity",
    "code": "KBP-202",
    "title": "Swati Trinity",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Ahmedabad",
    "area": "Corporate Fitout",
    "year": "2024",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/swati-trinity/02.webp",
    "coverAlt": "Open-plan corporate workspace with terrazzo flooring, terracotta workstation dividers, and linear LED lighting.",
    "aspect": "wide",
    "summary": "Corporate workspace pairing exposed concrete-tone walls, terrazzo floors, custom workstation pods, glass cabins, and geometric ceiling grids.",
    "brief": "End-to-end commercial fitout incorporating modular desking fabricated in our workshops, planter dividers, acoustic meeting rooms, structured data and electrical distribution, and clean multi-zone lighting.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/swati-trinity/02.webp",
        "alt": "Open-plan corporate workspace with terrazzo flooring, terracotta workstation dividers, and linear LED lighting.",
        "caption": "Plate 01 · Swati Trinity — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/swati-trinity/01.webp",
        "alt": "Swati Trinity — commercial interior view 02",
        "caption": "Plate 02 · Swati Trinity — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/03.webp",
        "alt": "Swati Trinity — commercial interior view 03",
        "caption": "Plate 03 · Swati Trinity — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/swati-trinity/04.webp",
        "alt": "Swati Trinity — commercial interior view 04",
        "caption": "Plate 04 · Swati Trinity — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/05.webp",
        "alt": "Swati Trinity — commercial interior view 05",
        "caption": "Plate 05 · Swati Trinity — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/06.webp",
        "alt": "Swati Trinity — commercial interior view 06",
        "caption": "Plate 06 · Swati Trinity — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/07.webp",
        "alt": "Swati Trinity — commercial interior view 07",
        "caption": "Plate 07 · Swati Trinity — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/swati-trinity/08.webp",
        "alt": "Swati Trinity — commercial interior view 08",
        "caption": "Plate 08 · Swati Trinity — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/09.webp",
        "alt": "Swati Trinity — commercial interior view 09",
        "caption": "Plate 09 · Swati Trinity — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/10.webp",
        "alt": "Swati Trinity — commercial interior view 10",
        "caption": "Plate 10 · Swati Trinity — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/11.webp",
        "alt": "Swati Trinity — commercial interior view 11",
        "caption": "Plate 11 · Swati Trinity — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/swati-trinity/12.webp",
        "alt": "Swati Trinity — commercial interior view 12",
        "caption": "Plate 12 · Swati Trinity — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/13.webp",
        "alt": "Swati Trinity — commercial interior view 13",
        "caption": "Plate 13 · Swati Trinity — Commercial interior detail",
        "tag": "Interiors",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "skydeck-seasons",
    "code": "KBP-103",
    "title": "Skydeck Seasons",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Luxury Residence",
    "year": "2025",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/skydeck-seasons/01.webp",
    "coverAlt": "Living lounge with fluted vertical timber paneling, curved grey sofa, track ceiling lights, and full-height sheer drapery.",
    "aspect": "tall",
    "summary": "High-rise residence crafted with fluted vertical timber cladding, micro-cement ceilings, curved lounge seating, and backlit marble vanity zones.",
    "brief": "Precision residential execution uniting custom wall paneling, concealed track lighting, stone-clad bathrooms with sanitary fittings, workshop-built wardrobes, and refined surface finishes.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/skydeck-seasons/01.webp",
        "alt": "Living lounge with fluted vertical timber paneling, curved grey sofa, track ceiling lights, and full-height sheer drapery.",
        "caption": "Plate 01 · Skydeck Seasons — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/skydeck-seasons/02.webp",
        "alt": "Skydeck Seasons — residential interior view 02",
        "caption": "Plate 02 · Skydeck Seasons — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/03.webp",
        "alt": "Skydeck Seasons — residential interior view 03",
        "caption": "Plate 03 · Skydeck Seasons — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/04.webp",
        "alt": "Skydeck Seasons — residential interior view 04",
        "caption": "Plate 04 · Skydeck Seasons — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/05.webp",
        "alt": "Skydeck Seasons — residential interior view 05",
        "caption": "Plate 05 · Skydeck Seasons — Residential interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/06.webp",
        "alt": "Skydeck Seasons — residential interior view 06",
        "caption": "Plate 06 · Skydeck Seasons — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/07.webp",
        "alt": "Skydeck Seasons — residential interior view 07",
        "caption": "Plate 07 · Skydeck Seasons — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/08.webp",
        "alt": "Skydeck Seasons — residential interior view 08",
        "caption": "Plate 08 · Skydeck Seasons — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/09.webp",
        "alt": "Skydeck Seasons — residential interior view 09",
        "caption": "Plate 09 · Skydeck Seasons — Residential interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/10.webp",
        "alt": "Skydeck Seasons — residential interior view 10",
        "caption": "Plate 10 · Skydeck Seasons — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/11.webp",
        "alt": "Skydeck Seasons — residential interior view 11",
        "caption": "Plate 11 · Skydeck Seasons — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/12.webp",
        "alt": "Skydeck Seasons — residential interior view 12",
        "caption": "Plate 12 · Skydeck Seasons — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/13.webp",
        "alt": "Skydeck Seasons — residential interior view 13",
        "caption": "Plate 13 · Skydeck Seasons — Residential interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/14.webp",
        "alt": "Skydeck Seasons — residential interior view 14",
        "caption": "Plate 14 · Skydeck Seasons — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "club-o7",
    "code": "KBP-302",
    "title": "Club O7",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Clubhouse & Venues",
    "year": "2024",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/club-o7/02.webp",
    "coverAlt": "Glazed clubhouse pavilion illuminated at dusk across a manicured lawn.",
    "aspect": "wide",
    "summary": "Expansive clubhouse and hospitality complex encompassing dining pavilions, lounges, fitness interiors, timber walkways, and arrival gates.",
    "brief": "Large-format hospitality execution covering civil paving, timber boardwalks, lounge and dining fitouts, glazed pavilions, ambient exterior lighting, and multi-trade MEP coordination.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/club-o7/02.webp",
        "alt": "Glazed clubhouse pavilion illuminated at dusk across a manicured lawn.",
        "caption": "Plate 01 · Club O7 — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/club-o7/01.webp",
        "alt": "Club O7 — hospitality interior view 02",
        "caption": "Plate 02 · Club O7 — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/03.webp",
        "alt": "Club O7 — hospitality interior view 03",
        "caption": "Plate 03 · Club O7 — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/04.webp",
        "alt": "Club O7 — hospitality interior view 04",
        "caption": "Plate 04 · Club O7 — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/05.webp",
        "alt": "Club O7 — hospitality interior view 05",
        "caption": "Plate 05 · Club O7 — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/06.webp",
        "alt": "Club O7 — hospitality interior view 06",
        "caption": "Plate 06 · Club O7 — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/07.webp",
        "alt": "Club O7 — hospitality interior view 07",
        "caption": "Plate 07 · Club O7 — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/08.webp",
        "alt": "Club O7 — hospitality interior view 08",
        "caption": "Plate 08 · Club O7 — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/09.webp",
        "alt": "Club O7 — hospitality interior view 09",
        "caption": "Plate 09 · Club O7 — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/10.webp",
        "alt": "Club O7 — hospitality interior view 10",
        "caption": "Plate 10 · Club O7 — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/11.webp",
        "alt": "Club O7 — hospitality interior view 11",
        "caption": "Plate 11 · Club O7 — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/12.webp",
        "alt": "Club O7 — hospitality interior view 12",
        "caption": "Plate 12 · Club O7 — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/13.webp",
        "alt": "Club O7 — hospitality interior view 13",
        "caption": "Plate 13 · Club O7 — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/14.webp",
        "alt": "Club O7 — hospitality interior view 14",
        "caption": "Plate 14 · Club O7 — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/15.webp",
        "alt": "Club O7 — hospitality interior view 15",
        "caption": "Plate 15 · Club O7 — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/16.webp",
        "alt": "Club O7 — hospitality interior view 16",
        "caption": "Plate 16 · Club O7 — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/17.webp",
        "alt": "Club O7 — hospitality interior view 17",
        "caption": "Plate 17 · Club O7 — Hospitality interior detail",
        "tag": "Interiors",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "ab-mehta-residence",
    "code": "KBP-104",
    "title": "AB Mehta Residence",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Full Turnkey Scope",
    "year": "2017",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/ab-mehta-residence/01.webp",
    "coverAlt": "Layered living and dining hall with textured grey stone walls, dark marble coffee table, and warm lighting.",
    "aspect": "wide",
    "summary": "Tailored residence featuring horizontal stone-clad walls, solid-wood doors, bespoke study shelving, and patterned flooring transitions.",
    "brief": "Delivered with meticulous site execution covering textured wall cladding, custom timber joinery, concealed ducting grilles, integrated lighting, and handcrafted study desks.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/ab-mehta-residence/01.webp",
        "alt": "Layered living and dining hall with textured grey stone walls, dark marble coffee table, and warm lighting.",
        "caption": "Plate 01 · AB Mehta Residence — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/ab-mehta-residence/02.webp",
        "alt": "AB Mehta Residence — residential interior view 02",
        "caption": "Plate 02 · AB Mehta Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ab-mehta-residence/03.webp",
        "alt": "AB Mehta Residence — residential interior view 03",
        "caption": "Plate 03 · AB Mehta Residence — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ab-mehta-residence/04.webp",
        "alt": "AB Mehta Residence — residential interior view 04",
        "caption": "Plate 04 · AB Mehta Residence — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ab-mehta-residence/05.webp",
        "alt": "AB Mehta Residence — residential interior view 05",
        "caption": "Plate 05 · AB Mehta Residence — Residential interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ab-mehta-residence/06.webp",
        "alt": "AB Mehta Residence — residential interior view 06",
        "caption": "Plate 06 · AB Mehta Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "huber-and-holly",
    "code": "KBP-303",
    "title": "Huber & Holly",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Dessert Bar & Cafe",
    "year": "2026",
    "delivery": "Turnkey Retail (01–06)",
    "coverImage": "/images/projects/huber-and-holly/06.webp",
    "coverAlt": "Boutique ice cream cafe interior with metal divider screens, globe pendant lamps, and arched street windows.",
    "aspect": "wide",
    "summary": "Flagship dessert cafe uniting branded counter joinery, vertical steel screens, warm globe pendants, and high-traffic stone flooring.",
    "brief": "Complete hospitality fitout delivered for live retail operations, covering custom service counters, stainless equipment coordination, glazed facade frames, electrical and plumbing lines, and seating layouts.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/huber-and-holly/06.webp",
        "alt": "Boutique ice cream cafe interior with metal divider screens, globe pendant lamps, and arched street windows.",
        "caption": "Plate 01 · Huber & Holly — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/huber-and-holly/01.webp",
        "alt": "Huber & Holly — hospitality interior view 02",
        "caption": "Plate 02 · Huber & Holly — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/02.webp",
        "alt": "Huber & Holly — hospitality interior view 03",
        "caption": "Plate 03 · Huber & Holly — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/03.webp",
        "alt": "Huber & Holly — hospitality interior view 04",
        "caption": "Plate 04 · Huber & Holly — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/04.webp",
        "alt": "Huber & Holly — hospitality interior view 05",
        "caption": "Plate 05 · Huber & Holly — Hospitality interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/huber-and-holly/05.webp",
        "alt": "Huber & Holly — hospitality interior view 06",
        "caption": "Plate 06 · Huber & Holly — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/07.webp",
        "alt": "Huber & Holly — hospitality interior view 07",
        "caption": "Plate 07 · Huber & Holly — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/08.webp",
        "alt": "Huber & Holly — hospitality interior view 08",
        "caption": "Plate 08 · Huber & Holly — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/09.webp",
        "alt": "Huber & Holly — hospitality interior view 09",
        "caption": "Plate 09 · Huber & Holly — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/10.webp",
        "alt": "Huber & Holly — hospitality interior view 10",
        "caption": "Plate 10 · Huber & Holly — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/11.webp",
        "alt": "Huber & Holly — hospitality interior view 11",
        "caption": "Plate 11 · Huber & Holly — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/12.webp",
        "alt": "Huber & Holly — hospitality interior view 12",
        "caption": "Plate 12 · Huber & Holly — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/13.webp",
        "alt": "Huber & Holly — hospitality interior view 13",
        "caption": "Plate 13 · Huber & Holly — Hospitality interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/14.webp",
        "alt": "Huber & Holly — hospitality interior view 14",
        "caption": "Plate 14 · Huber & Holly — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/huber-and-holly/15.webp",
        "alt": "Huber & Holly — hospitality interior view 15",
        "caption": "Plate 15 · Huber & Holly — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "amama-jewellers",
    "code": "KBP-402",
    "title": "AMAMA Jewellers",
    "sectorId": "retail",
    "sectorCode": "RTL",
    "sectorLabel": "Retail",
    "location": "Ahmedabad",
    "area": "Flagship Boutique",
    "year": "2025",
    "delivery": "Turnkey Retail (01–06)",
    "coverImage": "/images/projects/amama-jewellers/07.webp",
    "coverAlt": "Luxury jewellery boutique with warm beige niches, custom curved display pedestals, and brass showcase framing.",
    "aspect": "tall",
    "summary": "Boutique jewellery showroom built with arched plaster niches, brass-framed display vitrines, sculpted pedestals, and warm showcase lighting.",
    "brief": "Precision retail contracting uniting seamless plaster finishes, custom glass and metal vitrines, high-CRI focused display lighting, workshop-built cabinetry, and crisp handover detailing.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/amama-jewellers/07.webp",
        "alt": "Luxury jewellery boutique with warm beige niches, custom curved display pedestals, and brass showcase framing.",
        "caption": "Plate 01 · AMAMA Jewellers — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/amama-jewellers/01.webp",
        "alt": "AMAMA Jewellers — retail interior view 02",
        "caption": "Plate 02 · AMAMA Jewellers — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/amama-jewellers/02.webp",
        "alt": "AMAMA Jewellers — retail interior view 03",
        "caption": "Plate 03 · AMAMA Jewellers — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/03.webp",
        "alt": "AMAMA Jewellers — retail interior view 04",
        "caption": "Plate 04 · AMAMA Jewellers — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/04.webp",
        "alt": "AMAMA Jewellers — retail interior view 05",
        "caption": "Plate 05 · AMAMA Jewellers — Retail interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/amama-jewellers/05.webp",
        "alt": "AMAMA Jewellers — retail interior view 06",
        "caption": "Plate 06 · AMAMA Jewellers — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/06.webp",
        "alt": "AMAMA Jewellers — retail interior view 07",
        "caption": "Plate 07 · AMAMA Jewellers — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/08.webp",
        "alt": "AMAMA Jewellers — retail interior view 08",
        "caption": "Plate 08 · AMAMA Jewellers — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/amama-jewellers/09.webp",
        "alt": "AMAMA Jewellers — retail interior view 09",
        "caption": "Plate 09 · AMAMA Jewellers — Retail interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/amama-jewellers/10.webp",
        "alt": "AMAMA Jewellers — retail interior view 10",
        "caption": "Plate 10 · AMAMA Jewellers — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/11.webp",
        "alt": "AMAMA Jewellers — retail interior view 11",
        "caption": "Plate 11 · AMAMA Jewellers — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/amama-jewellers/12.webp",
        "alt": "AMAMA Jewellers — retail interior view 12",
        "caption": "Plate 12 · AMAMA Jewellers — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "torral-office",
    "code": "KBP-203",
    "title": "Torral Office",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Ahmedabad",
    "area": "Executive Office",
    "year": "2024",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/torral-office/06.webp",
    "coverAlt": "Executive office suite with slatted timber ceiling, framed glass partitions, and bespoke lounge furniture.",
    "aspect": "wide",
    "summary": "Executive commercial office combining fluted walnut paneling, black-framed acoustic glazing, slatted ceilings, and tailored executive desks.",
    "brief": "Turnkey office execution covering custom timber wall cladding, modular glass partition systems, executive desk fabrication, concealed HVAC diffusers, and integrated lighting controls.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/torral-office/06.webp",
        "alt": "Executive office suite with slatted timber ceiling, framed glass partitions, and bespoke lounge furniture.",
        "caption": "Plate 01 · Torral Office — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/torral-office/01.webp",
        "alt": "Torral Office — commercial interior view 02",
        "caption": "Plate 02 · Torral Office — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/02.webp",
        "alt": "Torral Office — commercial interior view 03",
        "caption": "Plate 03 · Torral Office — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/torral-office/03.webp",
        "alt": "Torral Office — commercial interior view 04",
        "caption": "Plate 04 · Torral Office — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/04.webp",
        "alt": "Torral Office — commercial interior view 05",
        "caption": "Plate 05 · Torral Office — Commercial interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/torral-office/05.webp",
        "alt": "Torral Office — commercial interior view 06",
        "caption": "Plate 06 · Torral Office — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/07.webp",
        "alt": "Torral Office — commercial interior view 07",
        "caption": "Plate 07 · Torral Office — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/torral-office/08.webp",
        "alt": "Torral Office — commercial interior view 08",
        "caption": "Plate 08 · Torral Office — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/09.webp",
        "alt": "Torral Office — commercial interior view 09",
        "caption": "Plate 09 · Torral Office — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/10.webp",
        "alt": "Torral Office — commercial interior view 10",
        "caption": "Plate 10 · Torral Office — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/11.webp",
        "alt": "Torral Office — commercial interior view 11",
        "caption": "Plate 11 · Torral Office — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/torral-office/12.webp",
        "alt": "Torral Office — commercial interior view 12",
        "caption": "Plate 12 · Torral Office — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/13.webp",
        "alt": "Torral Office — commercial interior view 13",
        "caption": "Plate 13 · Torral Office — Commercial interior detail",
        "tag": "Interiors",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "anil-jain-residence",
    "code": "KBP-105",
    "title": "Anil Jain Residence",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Custom Residence",
    "year": "2017",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/anil-jain-residence/01.webp",
    "coverAlt": "Curved timber-clad lounge and custom staircase illuminated by warm indirect lighting.",
    "aspect": "wide",
    "summary": "Custom residence highlighted by curved brick-and-timber feature walls, handcrafted staircases, warm wooden kitchens, and serene suites.",
    "brief": "Bespoke residential execution showcasing workshop-crafted curved joinery, custom kitchen islands, concealed cove illumination, stone bathroom vanities, and durable timber finishes.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/anil-jain-residence/01.webp",
        "alt": "Curved timber-clad lounge and custom staircase illuminated by warm indirect lighting.",
        "caption": "Plate 01 · Anil Jain Residence — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/anil-jain-residence/02.webp",
        "alt": "Anil Jain Residence — residential interior view 02",
        "caption": "Plate 02 · Anil Jain Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/anil-jain-residence/03.webp",
        "alt": "Anil Jain Residence — residential interior view 03",
        "caption": "Plate 03 · Anil Jain Residence — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/anil-jain-residence/04.webp",
        "alt": "Anil Jain Residence — residential interior view 04",
        "caption": "Plate 04 · Anil Jain Residence — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/anil-jain-residence/05.webp",
        "alt": "Anil Jain Residence — residential interior view 05",
        "caption": "Plate 05 · Anil Jain Residence — Residential interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/anil-jain-residence/06.webp",
        "alt": "Anil Jain Residence — residential interior view 06",
        "caption": "Plate 06 · Anil Jain Residence — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "artivo-gallery",
    "code": "KBP-403",
    "title": "Artivo Gallery",
    "sectorId": "retail",
    "sectorCode": "RTL",
    "sectorLabel": "Retail",
    "location": "Ahmedabad",
    "area": "Bathware Showroom",
    "year": "2026",
    "delivery": "Turnkey Retail (01–06)",
    "coverImage": "/images/projects/artivo-gallery/07.webp",
    "coverAlt": "Contemporary bathware showroom displaying wall-mounted fittings on warm timber panels with recessed lighting.",
    "aspect": "wide",
    "summary": "Multi-bay bathware and sanitary showroom integrating working plumbing wall displays, warm timber mock-ups, and clean tile backdrops.",
    "brief": "Specialized showroom fitout combining precision plumbing rough-ins and sanitary mounting panels, custom vanity millwork, textured wall tiling, illuminated signage, and zoned showcase lighting.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/artivo-gallery/07.webp",
        "alt": "Contemporary bathware showroom displaying wall-mounted fittings on warm timber panels with recessed lighting.",
        "caption": "Plate 01 · Artivo Gallery — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/artivo-gallery/01.webp",
        "alt": "Artivo Gallery — retail interior view 02",
        "caption": "Plate 02 · Artivo Gallery — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/artivo-gallery/02.webp",
        "alt": "Artivo Gallery — retail interior view 03",
        "caption": "Plate 03 · Artivo Gallery — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/artivo-gallery/03.webp",
        "alt": "Artivo Gallery — retail interior view 04",
        "caption": "Plate 04 · Artivo Gallery — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/04.webp",
        "alt": "Artivo Gallery — retail interior view 05",
        "caption": "Plate 05 · Artivo Gallery — Retail interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/05.webp",
        "alt": "Artivo Gallery — retail interior view 06",
        "caption": "Plate 06 · Artivo Gallery — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/06.webp",
        "alt": "Artivo Gallery — retail interior view 07",
        "caption": "Plate 07 · Artivo Gallery — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/artivo-gallery/08.webp",
        "alt": "Artivo Gallery — retail interior view 08",
        "caption": "Plate 08 · Artivo Gallery — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/artivo-gallery/09.webp",
        "alt": "Artivo Gallery — retail interior view 09",
        "caption": "Plate 09 · Artivo Gallery — Retail interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/10.webp",
        "alt": "Artivo Gallery — retail interior view 10",
        "caption": "Plate 10 · Artivo Gallery — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/artivo-gallery/11.webp",
        "alt": "Artivo Gallery — retail interior view 11",
        "caption": "Plate 11 · Artivo Gallery — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/artivo-gallery/12.webp",
        "alt": "Artivo Gallery — retail interior view 12",
        "caption": "Plate 12 · Artivo Gallery — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/13.webp",
        "alt": "Artivo Gallery — retail interior view 13",
        "caption": "Plate 13 · Artivo Gallery — Retail interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/14.webp",
        "alt": "Artivo Gallery — retail interior view 14",
        "caption": "Plate 14 · Artivo Gallery — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "gaya-cafe",
    "code": "KBP-304",
    "title": "Gaya Cafe",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Cafe & Bakery",
    "year": "2026",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/gaya-cafe/05.webp",
    "coverAlt": "Bright artisan cafe counter with glass pastry display, arched wall trims, and warm wooden seating.",
    "aspect": "wide",
    "summary": "Warm neighborhood cafe and bakery built with arched brass wall trims, tiled back-bar walls, illuminated pastry counters, and custom banquette seating.",
    "brief": "Turnkey hospitality fitout delivering civil finishes, glazed frontages, refrigeration and electrical rough-ins, custom dining furniture, textured wall tiles, and ambient pendant lighting.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/gaya-cafe/05.webp",
        "alt": "Bright artisan cafe counter with glass pastry display, arched wall trims, and warm wooden seating.",
        "caption": "Plate 01 · Gaya Cafe — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/gaya-cafe/01.webp",
        "alt": "Gaya Cafe — hospitality interior view 02",
        "caption": "Plate 02 · Gaya Cafe — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/02.webp",
        "alt": "Gaya Cafe — hospitality interior view 03",
        "caption": "Plate 03 · Gaya Cafe — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/03.webp",
        "alt": "Gaya Cafe — hospitality interior view 04",
        "caption": "Plate 04 · Gaya Cafe — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/04.webp",
        "alt": "Gaya Cafe — hospitality interior view 05",
        "caption": "Plate 05 · Gaya Cafe — Hospitality interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/gaya-cafe/06.webp",
        "alt": "Gaya Cafe — hospitality interior view 06",
        "caption": "Plate 06 · Gaya Cafe — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/07.webp",
        "alt": "Gaya Cafe — hospitality interior view 07",
        "caption": "Plate 07 · Gaya Cafe — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/08.webp",
        "alt": "Gaya Cafe — hospitality interior view 08",
        "caption": "Plate 08 · Gaya Cafe — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/gaya-cafe/09.webp",
        "alt": "Gaya Cafe — hospitality interior view 09",
        "caption": "Plate 09 · Gaya Cafe — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/10.webp",
        "alt": "Gaya Cafe — hospitality interior view 10",
        "caption": "Plate 10 · Gaya Cafe — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/11.webp",
        "alt": "Gaya Cafe — hospitality interior view 11",
        "caption": "Plate 11 · Gaya Cafe — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/12.webp",
        "alt": "Gaya Cafe — hospitality interior view 12",
        "caption": "Plate 12 · Gaya Cafe — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/13.webp",
        "alt": "Gaya Cafe — hospitality interior view 13",
        "caption": "Plate 13 · Gaya Cafe — Hospitality interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/14.webp",
        "alt": "Gaya Cafe — hospitality interior view 14",
        "caption": "Plate 14 · Gaya Cafe — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "dahej-torrent",
    "code": "KBP-204",
    "title": "Dahej Torrent",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Dahej, Gujarat",
    "area": "Corporate Campus",
    "year": "2017",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/dahej-torrent/04.webp",
    "coverAlt": "Daylit executive floor overlooking water with custom wooden workstations and full-height glazing.",
    "aspect": "wide",
    "summary": "Corporate facility interiors encompassing open workstations, executive conference rooms, auditorium seating halls, and waterfront glazed cabins.",
    "brief": "Comprehensive commercial contracting across corporate floors including custom boardroom tables, acoustic wall paneling, false ceilings, electrical and networking infrastructure, and workshop-made storage.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/dahej-torrent/04.webp",
        "alt": "Daylit executive floor overlooking water with custom wooden workstations and full-height glazing.",
        "caption": "Plate 01 · Dahej Torrent — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/dahej-torrent/01.webp",
        "alt": "Dahej Torrent — commercial interior view 02",
        "caption": "Plate 02 · Dahej Torrent — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/02.webp",
        "alt": "Dahej Torrent — commercial interior view 03",
        "caption": "Plate 03 · Dahej Torrent — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/dahej-torrent/03.webp",
        "alt": "Dahej Torrent — commercial interior view 04",
        "caption": "Plate 04 · Dahej Torrent — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/05.webp",
        "alt": "Dahej Torrent — commercial interior view 05",
        "caption": "Plate 05 · Dahej Torrent — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/06.webp",
        "alt": "Dahej Torrent — commercial interior view 06",
        "caption": "Plate 06 · Dahej Torrent — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/07.webp",
        "alt": "Dahej Torrent — commercial interior view 07",
        "caption": "Plate 07 · Dahej Torrent — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/dahej-torrent/08.webp",
        "alt": "Dahej Torrent — commercial interior view 08",
        "caption": "Plate 08 · Dahej Torrent — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/09.webp",
        "alt": "Dahej Torrent — commercial interior view 09",
        "caption": "Plate 09 · Dahej Torrent — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/10.webp",
        "alt": "Dahej Torrent — commercial interior view 10",
        "caption": "Plate 10 · Dahej Torrent — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/11.webp",
        "alt": "Dahej Torrent — commercial interior view 11",
        "caption": "Plate 11 · Dahej Torrent — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/dahej-torrent/12.webp",
        "alt": "Dahej Torrent — commercial interior view 12",
        "caption": "Plate 12 · Dahej Torrent — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/13.webp",
        "alt": "Dahej Torrent — commercial interior view 13",
        "caption": "Plate 13 · Dahej Torrent — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/14.webp",
        "alt": "Dahej Torrent — commercial interior view 14",
        "caption": "Plate 14 · Dahej Torrent — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/15.webp",
        "alt": "Dahej Torrent — commercial interior view 15",
        "caption": "Plate 15 · Dahej Torrent — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "havmor-motera",
    "code": "KBP-305",
    "title": "Havmor Motera",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Restaurant Fitout",
    "year": "2024",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/havmor-motera/07.webp",
    "coverAlt": "Restaurant interior featuring slatted timber ceilings, black steel-framed wooden partitions, and decorative wheel motifs.",
    "aspect": "tall",
    "summary": "Full-service dining interior featuring custom steel-and-timber divider frames, slatted wood soffits, patterned stone floors, and warm dining lighting.",
    "brief": "Turnkey restaurant delivery integrating bespoke timber partitions, acoustic slat ceilings, custom booths and dining tables, concealed MEP engineering, and durable commercial finishes.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/havmor-motera/07.webp",
        "alt": "Restaurant interior featuring slatted timber ceilings, black steel-framed wooden partitions, and decorative wheel motifs.",
        "caption": "Plate 01 · Havmor Motera — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/havmor-motera/01.webp",
        "alt": "Havmor Motera — hospitality interior view 02",
        "caption": "Plate 02 · Havmor Motera — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/havmor-motera/02.webp",
        "alt": "Havmor Motera — hospitality interior view 03",
        "caption": "Plate 03 · Havmor Motera — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/03.webp",
        "alt": "Havmor Motera — hospitality interior view 04",
        "caption": "Plate 04 · Havmor Motera — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/04.webp",
        "alt": "Havmor Motera — hospitality interior view 05",
        "caption": "Plate 05 · Havmor Motera — Hospitality interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/havmor-motera/05.webp",
        "alt": "Havmor Motera — hospitality interior view 06",
        "caption": "Plate 06 · Havmor Motera — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/06.webp",
        "alt": "Havmor Motera — hospitality interior view 07",
        "caption": "Plate 07 · Havmor Motera — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/08.webp",
        "alt": "Havmor Motera — hospitality interior view 08",
        "caption": "Plate 08 · Havmor Motera — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/havmor-motera/09.webp",
        "alt": "Havmor Motera — hospitality interior view 09",
        "caption": "Plate 09 · Havmor Motera — Hospitality interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/10.webp",
        "alt": "Havmor Motera — hospitality interior view 10",
        "caption": "Plate 10 · Havmor Motera — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/11.webp",
        "alt": "Havmor Motera — hospitality interior view 11",
        "caption": "Plate 11 · Havmor Motera — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "chandulal-showroom",
    "code": "KBP-404",
    "title": "Chandulal & Sons",
    "sectorId": "retail",
    "sectorCode": "RTL",
    "sectorLabel": "Retail",
    "location": "Ahmedabad",
    "area": "Showroom Fitout",
    "year": "2024",
    "delivery": "Turnkey Retail (01–06)",
    "coverImage": "/images/projects/chandulal-showroom/02.webp",
    "coverAlt": "Retail bathware showroom with dark ceiling bays, circular mirror installations, and illuminated fixture displays.",
    "aspect": "wide",
    "summary": "Dedicated bathware and sanitary showroom featuring backlit circular mirrors, modular fixture display bays, and high-contrast ceiling treatments.",
    "brief": "Turnkey retail execution combining facade cladding and signage, working plumbing display bays, electrical and mirror lighting circuits, tiled mock-up zones, and custom counters.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/chandulal-showroom/02.webp",
        "alt": "Retail bathware showroom with dark ceiling bays, circular mirror installations, and illuminated fixture displays.",
        "caption": "Plate 01 · Chandulal & Sons — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/chandulal-showroom/01.webp",
        "alt": "Chandulal & Sons — retail interior view 02",
        "caption": "Plate 02 · Chandulal & Sons — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/chandulal-showroom/03.webp",
        "alt": "Chandulal & Sons — retail interior view 03",
        "caption": "Plate 03 · Chandulal & Sons — Retail interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/chandulal-showroom/04.webp",
        "alt": "Chandulal & Sons — retail interior view 04",
        "caption": "Plate 04 · Chandulal & Sons — Retail interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/chandulal-showroom/05.webp",
        "alt": "Chandulal & Sons — retail interior view 05",
        "caption": "Plate 05 · Chandulal & Sons — Retail interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/chandulal-showroom/06.webp",
        "alt": "Chandulal & Sons — retail interior view 06",
        "caption": "Plate 06 · Chandulal & Sons — Retail interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "nimmya-ahmedabad",
    "code": "KBP-205",
    "title": "Nimmya",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Ahmedabad",
    "area": "Healthcare & Office",
    "year": "2024",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/nimmya-ahmedabad/01.webp",
    "coverAlt": "Sunlit healthcare waiting lounge with modular upholstered seating, timber ceiling accents, and wide windows.",
    "aspect": "wide",
    "summary": "Modern healthcare and administrative facility uniting sunlit waiting lounges, consultation suites, clinical procedure rooms, and wood-slat ceilings.",
    "brief": "Precision institutional fitout executing hygienic flooring and wall surfaces, medical electrical and HVAC coordination, custom reception and waiting furniture, and acoustic consultation cabins.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/nimmya-ahmedabad/01.webp",
        "alt": "Sunlit healthcare waiting lounge with modular upholstered seating, timber ceiling accents, and wide windows.",
        "caption": "Plate 01 · Nimmya — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/02.webp",
        "alt": "Nimmya — commercial interior view 02",
        "caption": "Plate 02 · Nimmya — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/03.webp",
        "alt": "Nimmya — commercial interior view 03",
        "caption": "Plate 03 · Nimmya — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/04.webp",
        "alt": "Nimmya — commercial interior view 04",
        "caption": "Plate 04 · Nimmya — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/05.webp",
        "alt": "Nimmya — commercial interior view 05",
        "caption": "Plate 05 · Nimmya — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/06.webp",
        "alt": "Nimmya — commercial interior view 06",
        "caption": "Plate 06 · Nimmya — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/07.webp",
        "alt": "Nimmya — commercial interior view 07",
        "caption": "Plate 07 · Nimmya — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/08.webp",
        "alt": "Nimmya — commercial interior view 08",
        "caption": "Plate 08 · Nimmya — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/09.webp",
        "alt": "Nimmya — commercial interior view 09",
        "caption": "Plate 09 · Nimmya — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/10.webp",
        "alt": "Nimmya — commercial interior view 10",
        "caption": "Plate 10 · Nimmya — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/11.webp",
        "alt": "Nimmya — commercial interior view 11",
        "caption": "Plate 11 · Nimmya — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/12.webp",
        "alt": "Nimmya — commercial interior view 12",
        "caption": "Plate 12 · Nimmya — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "olive-greens",
    "code": "KBP-106",
    "title": "Olive Greens",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Residential Fitout",
    "year": "2022",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/olive-greens/07.webp",
    "coverAlt": "Compact study desk and custom veneer cabinetry framed beside slatted window blinds.",
    "aspect": "tall",
    "summary": "Refined urban residence featuring warm walnut cabinetry, custom bedroom headboards, floating stone-top bars, and tailored soft seating.",
    "brief": "Turnkey apartment execution covering modular wardrobes, custom study units, veneer wall cladding, lighting layouts, and precision-fitted bedroom and living joinery.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/olive-greens/07.webp",
        "alt": "Compact study desk and custom veneer cabinetry framed beside slatted window blinds.",
        "caption": "Plate 01 · Olive Greens — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/olive-greens/01.webp",
        "alt": "Olive Greens — residential interior view 02",
        "caption": "Plate 02 · Olive Greens — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/olive-greens/02.webp",
        "alt": "Olive Greens — residential interior view 03",
        "caption": "Plate 03 · Olive Greens — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/03.webp",
        "alt": "Olive Greens — residential interior view 04",
        "caption": "Plate 04 · Olive Greens — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/04.webp",
        "alt": "Olive Greens — residential interior view 05",
        "caption": "Plate 05 · Olive Greens — Residential interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/olive-greens/05.webp",
        "alt": "Olive Greens — residential interior view 06",
        "caption": "Plate 06 · Olive Greens — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/06.webp",
        "alt": "Olive Greens — residential interior view 07",
        "caption": "Plate 07 · Olive Greens — Residential interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/08.webp",
        "alt": "Olive Greens — residential interior view 08",
        "caption": "Plate 08 · Olive Greens — Residential interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/olive-greens/09.webp",
        "alt": "Olive Greens — residential interior view 09",
        "caption": "Plate 09 · Olive Greens — Residential interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/olive-greens/10.webp",
        "alt": "Olive Greens — residential interior view 10",
        "caption": "Plate 10 · Olive Greens — Residential interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "ankur-havmor",
    "code": "KBP-306",
    "title": "Ankur Havmor",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Restaurant Fitout",
    "year": "2016",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/ankur-havmor/03.webp",
    "coverAlt": "Spacious restaurant dining hall with warm timber wall panels, pendant lighting, and upholstered dining chairs.",
    "aspect": "wide",
    "summary": "High-capacity dining restaurant uniting textured wall panels, metal-and-glass mezzanine screens, custom banquettes, and warm overhead lighting.",
    "brief": "Complete hospitality fitout delivered under single-point responsibility, covering civil flooring, dining furniture, decorative glass partitions, kitchen utility coordination, and acoustic ceiling treatments.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/ankur-havmor/03.webp",
        "alt": "Spacious restaurant dining hall with warm timber wall panels, pendant lighting, and upholstered dining chairs.",
        "caption": "Plate 01 · Ankur Havmor — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/ankur-havmor/01.webp",
        "alt": "Ankur Havmor — hospitality interior view 02",
        "caption": "Plate 02 · Ankur Havmor — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/02.webp",
        "alt": "Ankur Havmor — hospitality interior view 03",
        "caption": "Plate 03 · Ankur Havmor — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ankur-havmor/04.webp",
        "alt": "Ankur Havmor — hospitality interior view 04",
        "caption": "Plate 04 · Ankur Havmor — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/05.webp",
        "alt": "Ankur Havmor — hospitality interior view 05",
        "caption": "Plate 05 · Ankur Havmor — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/06.webp",
        "alt": "Ankur Havmor — hospitality interior view 06",
        "caption": "Plate 06 · Ankur Havmor — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/07.webp",
        "alt": "Ankur Havmor — hospitality interior view 07",
        "caption": "Plate 07 · Ankur Havmor — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ankur-havmor/08.webp",
        "alt": "Ankur Havmor — hospitality interior view 08",
        "caption": "Plate 08 · Ankur Havmor — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/09.webp",
        "alt": "Ankur Havmor — hospitality interior view 09",
        "caption": "Plate 09 · Ankur Havmor — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/10.webp",
        "alt": "Ankur Havmor — hospitality interior view 10",
        "caption": "Plate 10 · Ankur Havmor — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/11.webp",
        "alt": "Ankur Havmor — hospitality interior view 11",
        "caption": "Plate 11 · Ankur Havmor — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ankur-havmor/12.webp",
        "alt": "Ankur Havmor — hospitality interior view 12",
        "caption": "Plate 12 · Ankur Havmor — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/13.webp",
        "alt": "Ankur Havmor — hospitality interior view 13",
        "caption": "Plate 13 · Ankur Havmor — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/14.webp",
        "alt": "Ankur Havmor — hospitality interior view 14",
        "caption": "Plate 14 · Ankur Havmor — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "aman-party-plot",
    "code": "KBP-307",
    "title": "Aman Party Plot",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Open-Air Venue",
    "year": "2013",
    "delivery": "Civil, MEP & Landscape",
    "coverImage": "/images/projects/aman-party-plot/01.webp",
    "coverAlt": "Monumental illuminated entrance gateway opening onto a paved colonnade and open lawn at twilight.",
    "aspect": "wide",
    "summary": "Open-air event venue featuring a monumental gateway portal, colonnaded walkways, decorative CNC-cut backlit screens, and lawn lighting.",
    "brief": "Outdoor hospitality infrastructure covering boundary stone masonry, illuminated feature screens, paved arrival courts, high-mast event lighting, and concealed utility lines across landscaped grounds.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/aman-party-plot/01.webp",
        "alt": "Monumental illuminated entrance gateway opening onto a paved colonnade and open lawn at twilight.",
        "caption": "Plate 01 · Aman Party Plot — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/aman-party-plot/02.webp",
        "alt": "Aman Party Plot — hospitality interior view 02",
        "caption": "Plate 02 · Aman Party Plot — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/aman-party-plot/03.webp",
        "alt": "Aman Party Plot — hospitality interior view 03",
        "caption": "Plate 03 · Aman Party Plot — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/aman-party-plot/04.webp",
        "alt": "Aman Party Plot — hospitality interior view 04",
        "caption": "Plate 04 · Aman Party Plot — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/aman-party-plot/05.webp",
        "alt": "Aman Party Plot — hospitality interior view 05",
        "caption": "Plate 05 · Aman Party Plot — Hospitality interior detail",
        "tag": "Interiors",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "corporate-workspace",
    "code": "KBP-206",
    "title": "Corporate Workspace",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Ahmedabad",
    "area": "Commercial Office",
    "year": "2016",
    "delivery": "Civil, MEP & Workstations",
    "coverImage": "/images/projects/corporate-workspace/01.webp",
    "coverAlt": "Industrial-style commercial floor with exposed ceiling services, glass partitions, and concrete-finish workstation bays.",
    "aspect": "wide",
    "summary": "Industrial-modern office floor pairing exposed painted ceiling services, concrete-finish workstation partitions, glass enclosures, and pop-color storage.",
    "brief": "Turnkey commercial execution covering heavy-duty modular workstation walls, exposed overhead ducting and cable trays, linear suspended lighting, glass meeting rooms, and durable flooring.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/corporate-workspace/01.webp",
        "alt": "Industrial-style commercial floor with exposed ceiling services, glass partitions, and concrete-finish workstation bays.",
        "caption": "Plate 01 · Corporate Workspace — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/corporate-workspace/02.webp",
        "alt": "Corporate Workspace — commercial interior view 02",
        "caption": "Plate 02 · Corporate Workspace — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/03.webp",
        "alt": "Corporate Workspace — commercial interior view 03",
        "caption": "Plate 03 · Corporate Workspace — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/04.webp",
        "alt": "Corporate Workspace — commercial interior view 04",
        "caption": "Plate 04 · Corporate Workspace — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/05.webp",
        "alt": "Corporate Workspace — commercial interior view 05",
        "caption": "Plate 05 · Corporate Workspace — Commercial interior detail",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/corporate-workspace/06.webp",
        "alt": "Corporate Workspace — commercial interior view 06",
        "caption": "Plate 06 · Corporate Workspace — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/07.webp",
        "alt": "Corporate Workspace — commercial interior view 07",
        "caption": "Plate 07 · Corporate Workspace — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/08.webp",
        "alt": "Corporate Workspace — commercial interior view 08",
        "caption": "Plate 08 · Corporate Workspace — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/corporate-workspace/09.webp",
        "alt": "Corporate Workspace — commercial interior view 09",
        "caption": "Plate 09 · Corporate Workspace — Commercial interior detail",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/10.webp",
        "alt": "Corporate Workspace — commercial interior view 10",
        "caption": "Plate 10 · Corporate Workspace — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/11.webp",
        "alt": "Corporate Workspace — commercial interior view 11",
        "caption": "Plate 11 · Corporate Workspace — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/12.webp",
        "alt": "Corporate Workspace — commercial interior view 12",
        "caption": "Plate 12 · Corporate Workspace — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/13.webp",
        "alt": "Corporate Workspace — commercial interior view 13",
        "caption": "Plate 13 · Corporate Workspace — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/14.webp",
        "alt": "Corporate Workspace — commercial interior view 14",
        "caption": "Plate 14 · Corporate Workspace — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/15.webp",
        "alt": "Corporate Workspace — commercial interior view 15",
        "caption": "Plate 15 · Corporate Workspace — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/16.webp",
        "alt": "Corporate Workspace — commercial interior view 16",
        "caption": "Plate 16 · Corporate Workspace — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "lounge-bar",
    "code": "KBP-308",
    "title": "Lounge & Bar",
    "sectorId": "hospitality",
    "sectorCode": "HSP",
    "sectorLabel": "Hospitality",
    "location": "Ahmedabad",
    "area": "Nightlife & Lounge",
    "year": "2022",
    "delivery": "Full Turnkey (01–06)",
    "coverImage": "/images/projects/lounge-bar/01.webp",
    "coverAlt": "Mood-lit lounge seating alcove with perforated wall panels, circular ottomans, and concealed perimeter LEDs.",
    "aspect": "wide",
    "summary": "Atmospheric lounge and bar featuring perforated backlit wall panels, illuminated DJ console frontage, custom banquette seating, and dynamic lighting.",
    "brief": "Specialized nightlife fitout delivering acoustic wall treatments, custom bar and console fabrication, programmable ceiling and cove LED circuits, flooring transitions, and plush upholstered seating.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/lounge-bar/01.webp",
        "alt": "Mood-lit lounge seating alcove with perforated wall panels, circular ottomans, and concealed perimeter LEDs.",
        "caption": "Plate 01 · Lounge & Bar — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/lounge-bar/02.webp",
        "alt": "Lounge & Bar — hospitality interior view 02",
        "caption": "Plate 02 · Lounge & Bar — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/03.webp",
        "alt": "Lounge & Bar — hospitality interior view 03",
        "caption": "Plate 03 · Lounge & Bar — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/lounge-bar/04.webp",
        "alt": "Lounge & Bar — hospitality interior view 04",
        "caption": "Plate 04 · Lounge & Bar — Hospitality interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/05.webp",
        "alt": "Lounge & Bar — hospitality interior view 05",
        "caption": "Plate 05 · Lounge & Bar — Hospitality interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/06.webp",
        "alt": "Lounge & Bar — hospitality interior view 06",
        "caption": "Plate 06 · Lounge & Bar — Hospitality interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/07.webp",
        "alt": "Lounge & Bar — hospitality interior view 07",
        "caption": "Plate 07 · Lounge & Bar — Hospitality interior detail",
        "tag": "Styling & MEP",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "the-wicker-studio",
    "code": "KBP-207",
    "title": "The Wicker Studio",
    "sectorId": "commercial",
    "sectorCode": "COM",
    "sectorLabel": "Commercial",
    "location": "Ahmedabad",
    "area": "Studio Showroom",
    "year": "2024",
    "delivery": "Turnkey Retail (01–06)",
    "coverImage": "/images/projects/the-wicker-studio/01.webp",
    "coverAlt": "Studio showroom featuring steel-mesh display frames, warm feature brick walls, and woven lounge seating.",
    "aspect": "wide",
    "summary": "Creative outdoor-furniture studio combining exposed brick accent walls, black steel display cages, colorful feature panels, and track lighting.",
    "brief": "Showroom contracting integrating custom brickwork feature panels, fabricated steel display frames, recessed and track lighting, zoning floor inlays, and lounge presentation bays.",
    "disciplines": [
      "Pre-Execution Review & Scheduling",
      "Civil & Structural Works",
      "MEP (Mechanical, Electrical & Plumbing)",
      "Custom Carpentry & Workshop",
      "Surface Finishes & Glazing",
      "Project Management & Handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/the-wicker-studio/01.webp",
        "alt": "Studio showroom featuring steel-mesh display frames, warm feature brick walls, and woven lounge seating.",
        "caption": "Plate 01 · The Wicker Studio — Primary view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/the-wicker-studio/02.webp",
        "alt": "The Wicker Studio — commercial interior view 02",
        "caption": "Plate 02 · The Wicker Studio — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/the-wicker-studio/03.webp",
        "alt": "The Wicker Studio — commercial interior view 03",
        "caption": "Plate 03 · The Wicker Studio — Commercial interior detail",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/the-wicker-studio/04.webp",
        "alt": "The Wicker Studio — commercial interior view 04",
        "caption": "Plate 04 · The Wicker Studio — Commercial interior detail",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/the-wicker-studio/05.webp",
        "alt": "The Wicker Studio — commercial interior view 05",
        "caption": "Plate 05 · The Wicker Studio — Commercial interior detail",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/the-wicker-studio/06.webp",
        "alt": "The Wicker Studio — commercial interior view 06",
        "caption": "Plate 06 · The Wicker Studio — Commercial interior detail",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  }
];
