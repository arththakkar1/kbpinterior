import type { MobileAspectRatio } from "@/lib/mobile-aspect";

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
  mobileAspect?: MobileAspectRatio;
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
  mobileSrc?: string;
  mobileAspect?: MobileAspectRatio;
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
  area: string; // Legacy project scope text
  floorAreaSqFt?: string;
  previousSlugs?: string[];
  showScope?: boolean;
  year: string;
  delivery: string;
  showDelivery?: boolean;
  coverImage: string;
  coverImageMobile?: string;
  coverImageMobileAspect?: MobileAspectRatio;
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
  mobileImage?: string;
  mobileAspect?: MobileAspectRatio;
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
  mobileAspect?: MobileAspectRatio;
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
  mobileAspect?: MobileAspectRatio;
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
  { label: "Modular Furniture", href: "/kbp-modular-kitchen" },
  { label: "Contact us", href: "/contact" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Modular Furniture", href: "/kbp-modular-kitchen" },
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
  alt: "KBP Interior Projects symmetrical glass and steel atrium with timber-slat ceilings and executive workspaces.",
  srHeading: "KBP Interior Projects.",
  line1: "From approved drawings",
  line2: "to final handover.",
  touchHint: "Touch the photograph to reveal its drawing",
  intro:
    "Turnkey interior execution from Ahmedabad since 1974 — from approved drawings to final handover.",
  ctaLabel: "View projects",
  caption: "KBP Interior Projects, completed atrium",
};

export const DEPARTMENTS: DepartmentData[] = [
  {
    id: "space-planning",
    number: "01 / 06",
    name: "Site preparation & scheduling",
    description:
      "Site checks against approved drawings, material sample boards, and phased work scheduling before execution begins.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F4F9FD",
    bed: "dept-visions",
    image: "/images/departments/design-analysis-materials.webp",
    imageAlt:
      "Curated stone, timber veneer, fabric swatches, and finish sample board.",
    imageWidth: 1344,
    imageHeight: 756,
    enquireLabel: "Enquire about site preparation",
    scopeTitle: "Site preparation & readiness",
    scopeItems: [
      "On-site inspection, readiness check, and review of approved drawings",
      "Physical sample boards with stone, timber, veneers, laminates, fabrics, and hardware",
      "Phased work scheduling and coordination across site trades",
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
        alt: "Completed pavilion executed from approved drawings at dusk.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "civil-structural",
    number: "02 / 06",
    name: "Civil & structural works",
    description:
      "Flooring in tiles, marble and wood, false ceilings, drywall and glass partitions, wall cladding, and acoustic panelling.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F7F1EE",
    bed: "dept-architecture",
    image: "/images/departments/civil-marble-hall.webp",
    imageAlt:
      "Double-height interior hall with marble flooring, finished wall surfaces, and custom staircase.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about civil works",
    scopeTitle: "Civil & structural work",
    scopeItems: [
      "Flooring installation in tiles, natural marble, and engineered or solid wood",
      "Multi-level gypsum, grid, and metal false ceilings",
      "Drywall partitions and acoustic glass partition systems",
      "Structural wall cladding and specialised acoustic panelling",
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
    name: "MEP (Mechanical, Electrical and Plumbing)",
    description:
      "Concealed electrical wiring, lighting, air conditioning (HVAC), fire-fighting sprinkler adjustments, networking cabling, plumbing lines, and sanitary fittings.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#EFF3E6",
    bed: "dept-interior",
    image: "/images/departments/mep-dining-hall.webp",
    imageAlt:
      "Interior dining hall with integrated ceiling lighting, services, and stone flooring.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about MEP works",
    scopeTitle: "Mechanical, Electrical and Plumbing systems",
    scopeItems: [
      "Concealed electrical wiring, distribution boards, and load balancing",
      "General, ambient, and task lighting installation",
      "Air conditioning (HVAC), ducting, and fresh-air ventilation",
      "Fire-fighting and sprinkler line adjustments with safety checks",
      "Structured networking, server, and data cabling",
      "Hot and cold water supply, drainage plumbing lines, and sanitary fittings",
    ],
    gallery: [
      {
        src: "/images/departments/finishes-vaulted-lounge.webp",
        alt: "Vaulted living room with integrated ambient lighting and concealed air conditioning.",
        width: 1080,
        height: 720,
      },
      {
        src: "/images/projects/house-of-verandahs-cover.webp",
        alt: "Warm evening ambient and interior lighting across rooms.",
        width: 1080,
        height: 810,
      },
      {
        src: "/images/projects/green-hills-cover.webp",
        alt: "Illuminated interior and poolside courtyard with coordinated MEP works.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04 / 06",
    name: "Custom joinery & factory furniture",
    description:
      "Wardrobes, modular furniture & kitchens, built-in appliances, door hardware, and custom joinery — made in our Ahmedabad workshops and fitted on site.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F3EEE7",
    bed: "dept-interior",
    image: "/images/departments/millwork-timber-living.webp",
    imageAlt:
      "Warm timber ceiling joinery, custom wall panelling, and living room furniture.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about custom joinery",
    scopeTitle: "Factory-made furniture, hardware & on-site fitting",
    scopeItems: [
      "Custom wardrobes and built-in storage made to millimetre accuracy in our Ahmedabad workshops",
      "Modular furniture & kitchens with built-in cabinetry, appliances, and internal organisers",
      "Custom executive tables and heavy-duty counters",
      "Fluted, veneered, and solid-timber wall panelling plus flush and solid-core doors",
      "Door hardware, concealed hinges, locks, and soft-close fittings",
      "Site signage and final fixture installation",
    ],
    gallery: [
      {
        src: "/images/departments/millwork-bedroom-joinery.webp",
        alt: "Custom timber bedroom panelling, ceiling joinery, and built-in storage.",
        width: 1080,
        height: 720,
      },
      {
        src: "/images/departments/workshop-joinery-studio.webp",
        alt: "Woodworking and custom joinery inside our Ahmedabad workshop.",
        width: 1344,
        height: 756,
      },
      {
        src: "/images/before-after/office-after.webp",
        alt: "Finished executive office with timber-veneer ceiling, pendant light, marble floor, and custom desk.",
        width: 1080,
        height: 1440,
      },
    ],
  },
  {
    id: "surface-finishes",
    number: "05 / 06",
    name: "Interior finishes",
    description:
      "Painting, timber polishing, veneer and laminate work, wallpaper, and textured wall finishes.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F2F2F4",
    bed: "dept-styling",
    image: "/images/departments/finishes-vaulted-lounge.webp",
    imageAlt:
      "Vaulted living space showing textured plaster, tonal paintwork, and polished finishes.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about interior finishes",
    scopeTitle: "Interior finishes",
    scopeItems: [
      "Multi-coat interior painting with dust-free surface preparation",
      "PU, melamine, and natural oil timber polishing",
      "Matched natural veneer and high-pressure laminate cladding",
      "Wallpaper and acoustic fabric wallcoverings",
      "Specialised lime-plaster, micro-cement, and textured wall finishes",
    ],
    gallery: [
      {
        src: "/images/departments/design-analysis-materials.webp",
        alt: "Sample board showing veneers, textures, and interior finish combinations.",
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
        alt: "Textured red wall finish paired with brass fixtures.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "management-handover",
    number: "06 / 06",
    name: "Project management & handover",
    description:
      "Site supervision, vendor coordination, stage inspections, final quality checks and corrections, and move-in-ready handover.",
    ctaLabel: "Explore scope",
    theme: "paper",
    paperColor: "#F0F2F5",
    bed: "dept-architecture",
    image: "/images/departments/handover-pavilion-dusk.webp",
    imageAlt:
      "Completed pavilion illuminated at blue hour, ready for final handover.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about turnkey management",
    scopeTitle: "Site supervision through final handover",
    scopeItems: [
      "Dedicated daily site supervision by experienced engineers and project managers",
      "Vendor coordination, material logistics, and procurement scheduling",
      "Stage-by-stage technical quality checks and testing",
      "Final quality checks and corrections to clear every snag before handover",
      "Post-construction deep cleaning and move-in-ready final handover",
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
    "image": "/images/projects/palodia-farmhouse/12.jpg",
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
    "image": "/images/projects/zaveri-corporate-house/01.jpg",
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
    "image": "/images/projects/eastin-hotels/05.jpg",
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
    "image": "/images/projects/xylus-showroom/01.jpg",
    "alt": "Ergonomic seating showroom featuring sculpted wave ceilings, backlit display panels, and warm timber flooring.",
    "width": 1600,
    "height": 1067,
    "fx": 0.5
  },
  {
    "slug": "seventy-residence",
    "name": "Seventy Residence",
    "code": "KBP-102",
    "href": "/projects/seventy-residence",
    "image": "/images/projects/residence-70-2/01.jpg",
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
    "image": "/images/projects/swati-trinity/02.jpg",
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
    line: "Turnkey fit-outs delivered to schedule.",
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
      "Seventy Residence bare shell: unfinished grey plaster walls, exposed ceiling conduits, raw doorway opening, and dusty concrete screed.",
    afterSrc: "/images/before-after/living-after.webp",
    afterAlt:
      "Seventy Residence handed over: fluted glass sliding door, tufted sectional sofa, patterned red rug, recessed spotlights, and finished ceiling.",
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
    title: "Site preparation & scheduling",
    summary:
      "Material sampling, site readiness checks, and trade scheduling prepared from approved drawings before work starts.",
    items: [
      "Site readiness & drawing check",
      "Material & finish sample boards",
      "Project scheduling & phasing",
    ],
  },
  {
    id: "civil-structural",
    number: "02",
    title: "Civil & structural works",
    summary:
      "Base site work covering masonry, stone flooring, ceilings, partitions, and acoustic wall panels.",
    items: [
      "Masonry & structural alterations",
      "Stone, tile & timber flooring",
      "False ceilings",
      "Drywall & glass partitions",
      "Wall cladding & acoustic panels",
    ],
  },
  {
    id: "mep",
    number: "03",
    title: "MEP (Mechanical, Electrical and Plumbing)",
    summary:
      "Concealed electrical, plumbing, and air conditioning systems fitted cleanly behind ceilings, walls, and joinery.",
    items: [
      "Electrical & concealed wiring",
      "General, ambient & task lighting",
      "Air conditioning (HVAC) & ventilation",
      "Fire-fighting & sprinkler systems",
      "Data & structured cabling",
      "Plumbing, drainage & sanitary fittings",
    ],
  },
  {
    id: "carpentry-millwork",
    number: "04",
    title: "Custom joinery & factory furniture",
    summary:
      "Made in our Ahmedabad workshops with quality hardware and built-in appliances, then installed cleanly on site.",
    items: [
      "Wardrobes & built-in storage",
      "Modular furniture, kitchens & appliances",
      "Custom counters",
      "Timber wall & ceiling joinery",
      "Flush & solid-core doors",
      "Door hardware & signage",
    ],
  },
  {
    id: "surface-finishes",
    number: "05",
    title: "Interior finishes",
    summary:
      "Painting, timber polishing, veneer, laminate, wallpaper, and textured wall finishes completed cleanly on site.",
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
    title: "Project management & handover",
    summary:
      "One responsible team from daily site supervision and vendor coordination through final quality checks and corrections to handover.",
    items: [
      "Dedicated site supervision",
      "Vendor coordination & logistics",
      "Final quality checks and corrections",
      "Deep cleaning & final handover",
    ],
  },
];

export const TURNKEY_SCOPES = [
  { value: "Full Turnkey Package", label: "Full turnkey" },
  { value: "Site preparation & scheduling", label: "Site preparation" },
  { value: "Civil & structural works", label: "Civil & structural" },
  { value: "MEP (Mechanical, Electrical and Plumbing)", label: "MEP" },
  { value: "Custom joinery & factory furniture", label: "Custom joinery" },
  { value: "Interior finishes", label: "Interior finishes" },
  { value: "Project management & handover", label: "Management & handover" },
] as const;

export const CLIENTS_HEADER = {
  kicker: "Trusted partnerships",
  title: "Long-term client relationships",
  subtitle:
    "Built on repeat projects and referrals from companies, developers, institutions, and project partners across India.",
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
    title: "Retail & Showroom",
    image: "/images/projects/green-hills-cover.webp",
    sectorTab: "retail",
  },
];

export const DESIGN_SCOPES = [
  { value: "Site preparation & scheduling", label: "Site preparation" },
  { value: "Civil & structural works", label: "Civil & structural" },
  { value: "MEP (Mechanical, Electrical and Plumbing)", label: "MEP" },
  { value: "Custom joinery & factory furniture", label: "Custom joinery" },
  { value: "Interior finishes", label: "Interior finishes" },
  { value: "Project management & handover", label: "Management & handover" },
] as const;

export const VISIT_PLACES: {
  value: VisitPlaceId;
  label: string;
  chipClass: string;
  name: string;
}[] = [
  {
    value: "studio",
    label: "KBP Interior Projects — Head Office",
    chipClass: "c-oxy",
    name: "KBP Interior Projects — Head Office",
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
      "Completed villas, bungalows, apartments, penthouses, sample flats, experience centres, modular furniture, and custom wardrobes.",
  },
  {
    id: "commercial",
    code: "COM",
    title: "COMMERCIAL",
    description:
      "Completed corporate offices, executive cabins, boardrooms, IT and co-working spaces, clinics, and institutional fit-outs.",
  },
  {
    id: "hospitality",
    code: "HSP",
    title: "HOSPITALITY",
    description:
      "Completed cafés, restaurants, lounges, bars, clubhouses, resorts, and open-air event venue infrastructure.",
  },
  {
    id: "retail",
    code: "RTL",
    title: "RETAIL",
    description:
      "Completed showrooms, flagship stores, jewellery, garment, eyewear, and auto display spaces, and retail fixtures.",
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
    "area": "Full turnkey execution",
    "year": "2025",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/palodia-farmhouse/12.jpg",
    "coverAlt": "Teak-slat ceiling lounge opening through timber-framed glazing onto a courtyard pool.",
    "aspect": "wide",
    "summary": "Private farmhouse executed with timber-slat ceilings, stone flooring, fluted wall panelling, and courtyard glazing.",
    "brief": "Full turnkey execution from approved drawings, covering stone flooring, fluted solid-wood joinery, concealed lighting and air conditioning, bedrooms, and glazed poolside lounge areas managed by one project team.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/palodia-farmhouse/12.jpg",
        "alt": "Teak-slat ceiling lounge opening through timber-framed glazing onto a courtyard pool.",
        "caption": "Photo 01 · Palodia Farmhouse — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/palodia-farmhouse/01.jpg",
        "alt": "Palodia Farmhouse — residential interior view 02",
        "caption": "Photo 02 · Palodia Farmhouse — Residential interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/palodia-farmhouse/02.jpg",
        "alt": "Palodia Farmhouse — residential interior view 03",
        "caption": "Photo 03 · Palodia Farmhouse — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/03.jpg",
        "alt": "Palodia Farmhouse — residential interior view 04",
        "caption": "Photo 04 · Palodia Farmhouse — Residential interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/palodia-farmhouse/04.jpg",
        "alt": "Palodia Farmhouse — residential interior view 05",
        "caption": "Photo 05 · Palodia Farmhouse — Residential interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/palodia-farmhouse/05.jpg",
        "alt": "Palodia Farmhouse — residential interior view 06",
        "caption": "Photo 06 · Palodia Farmhouse — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/06.jpg",
        "alt": "Palodia Farmhouse — residential interior view 07",
        "caption": "Photo 07 · Palodia Farmhouse — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/07.jpg",
        "alt": "Palodia Farmhouse — residential interior view 08",
        "caption": "Photo 08 · Palodia Farmhouse — Residential interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/palodia-farmhouse/08.jpg",
        "alt": "Palodia Farmhouse — residential interior view 09",
        "caption": "Photo 09 · Palodia Farmhouse — Residential interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/09.jpg",
        "alt": "Palodia Farmhouse — residential interior view 10",
        "caption": "Photo 10 · Palodia Farmhouse — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/10.jpg",
        "alt": "Palodia Farmhouse — residential interior view 11",
        "caption": "Photo 11 · Palodia Farmhouse — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/palodia-farmhouse/11.jpg",
        "alt": "Palodia Farmhouse — residential interior view 12",
        "caption": "Photo 12 · Palodia Farmhouse — Residential interior",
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
    "area": "Full turnkey execution",
    "year": "2026",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/zaveri-corporate-house/01.jpg",
    "coverAlt": "Symmetrical marble corporate lobby with timber-slat soffit, planters, and reflective water feature.",
    "aspect": "wide",
    "summary": "Multi-level corporate office with marble arrival lobbies, glass boardrooms, custom workstations, and timber-slat ceilings.",
    "brief": "Turnkey commercial execution covering stone flooring, acoustic glass cabins, timber-slat ceilings, concealed electrical and air conditioning works, executive workstations, quality checks, and final handover.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/zaveri-corporate-house/01.jpg",
        "alt": "Symmetrical marble corporate lobby with timber-slat soffit, planters, and reflective water feature.",
        "caption": "Photo 01 · Zaveri Corporate House — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/02.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 02",
        "caption": "Photo 02 · Zaveri Corporate House — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/04.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 03",
        "caption": "Photo 03 · Zaveri Corporate House — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/05.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 04",
        "caption": "Photo 04 · Zaveri Corporate House — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/06.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 05",
        "caption": "Photo 05 · Zaveri Corporate House — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/08.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 06",
        "caption": "Photo 06 · Zaveri Corporate House — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/09.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 07",
        "caption": "Photo 07 · Zaveri Corporate House — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/10.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 08",
        "caption": "Photo 08 · Zaveri Corporate House — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/11.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 09",
        "caption": "Photo 09 · Zaveri Corporate House — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/13.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 10",
        "caption": "Photo 10 · Zaveri Corporate House — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/zaveri-corporate-house/14.jpg",
        "alt": "Zaveri Corporate House — commercial interior view 11",
        "caption": "Photo 11 · Zaveri Corporate House — Commercial interior",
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
    "area": "Hospitality fit-out",
    "year": "2014",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/eastin-hotels/05.jpg",
    "coverAlt": "Hotel lobby with gold coffered ceiling chandeliers, custom reception counter, and upholstered lounge seating.",
    "aspect": "wide",
    "summary": "Full-service hotel interiors covering the lobby, dining hall, corridors, and suites in warm timber and stone finishes.",
    "brief": "Turnkey hospitality execution covering custom reception joinery, coffered ceiling lighting, acoustic room partitions, timber veneer panelling, electrical and plumbing works, and guestroom cabinetry.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/eastin-hotels/05.jpg",
        "alt": "Hotel lobby with gold coffered ceiling chandeliers, custom reception counter, and upholstered lounge seating.",
        "caption": "Photo 01 · Eastin Hotels — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/eastin-hotels/01.jpg",
        "alt": "Eastin Hotels — hospitality interior view 02",
        "caption": "Photo 02 · Eastin Hotels — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/02.jpg",
        "alt": "Eastin Hotels — hospitality interior view 03",
        "caption": "Photo 03 · Eastin Hotels — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/eastin-hotels/03.jpg",
        "alt": "Eastin Hotels — hospitality interior view 04",
        "caption": "Photo 04 · Eastin Hotels — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/04.jpg",
        "alt": "Eastin Hotels — hospitality interior view 05",
        "caption": "Photo 05 · Eastin Hotels — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/06.jpg",
        "alt": "Eastin Hotels — hospitality interior view 06",
        "caption": "Photo 06 · Eastin Hotels — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/eastin-hotels/07.jpg",
        "alt": "Eastin Hotels — hospitality interior view 07",
        "caption": "Photo 07 · Eastin Hotels — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/eastin-hotels/08.jpg",
        "alt": "Eastin Hotels — hospitality interior view 08",
        "caption": "Photo 08 · Eastin Hotels — Hospitality interior",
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
    "sectorLabel": "Retail & Showroom",
    "location": "Ahmedabad",
    "area": "Showroom fit-out",
    "year": "2025",
    "delivery": "Retail & Showroom turnkey (01–06)",
    "coverImage": "/images/projects/xylus-showroom/01.jpg",
    "coverAlt": "Ergonomic seating showroom featuring sculpted wave ceilings, backlit display panels, and warm timber flooring.",
    "aspect": "wide",
    "summary": "Seating showroom featuring curved ceilings, backlit display plinths, open-grid ceiling baffles, and consultation bays.",
    "brief": "Executed from approved retail drawings, including curved gypsum ceilings, black metal open-grid baffles, illuminated acrylic display partitions, timber-look flooring, and coordinated MEP (Mechanical, Electrical and Plumbing) works.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/xylus-showroom/01.jpg",
        "alt": "Ergonomic seating showroom featuring sculpted wave ceilings, backlit display panels, and warm timber flooring.",
        "caption": "Photo 01 · Xylus Showroom — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/xylus-showroom/02.jpg",
        "alt": "Xylus Showroom — retail interior view 02",
        "caption": "Photo 02 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/xylus-showroom/03.jpg",
        "alt": "Xylus Showroom — retail interior view 03",
        "caption": "Photo 03 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/xylus-showroom/04.jpg",
        "alt": "Xylus Showroom — retail interior view 04",
        "caption": "Photo 04 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/xylus-showroom/05.jpg",
        "alt": "Xylus Showroom — retail interior view 05",
        "caption": "Photo 05 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/xylus-showroom/06.jpg",
        "alt": "Xylus Showroom — retail interior view 06",
        "caption": "Photo 06 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/xylus-showroom/07.jpg",
        "alt": "Xylus Showroom — retail interior view 07",
        "caption": "Photo 07 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/xylus-showroom/08.jpg",
        "alt": "Xylus Showroom — retail interior view 08",
        "caption": "Photo 08 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/xylus-showroom/09.jpg",
        "alt": "Xylus Showroom — retail interior view 09",
        "caption": "Photo 09 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/xylus-showroom/10.jpg",
        "alt": "Xylus Showroom — retail interior view 10",
        "caption": "Photo 10 · Xylus Showroom — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  },
  {
    "slug": "seventy-residence",
    "code": "KBP-102",
    "title": "Seventy Residence",
    "sectorId": "residential",
    "sectorCode": "RES",
    "sectorLabel": "Residential",
    "location": "Ahmedabad",
    "area": "Full turnkey execution",
    "year": "2025",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/residence-70-2/01.jpg",
    "coverAlt": "Open living and dining space with tufted navy seating, statement ceiling lighting, and circular wall art.",
    "aspect": "wide",
    "summary": "Contemporary home with seamless grey flooring, custom timber study joinery, fluted panelling, and layered lighting.",
    "brief": "Executed from approved drawings with flooring finishes, custom solid-wood storage and study walls, wallpapered bedrooms, concealed lighting and air conditioning, and final handover.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/residence-70-2/01.jpg",
        "alt": "Open living and dining space with tufted navy seating, statement ceiling lighting, and circular wall art.",
        "caption": "Photo 01 · Seventy Residence — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/residence-70-2/02.jpg",
        "alt": "Seventy Residence — residential interior view 02",
        "caption": "Photo 02 · Seventy Residence — Residential interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/residence-70-2/03.jpg",
        "alt": "Seventy Residence — residential interior view 03",
        "caption": "Photo 03 · Seventy Residence — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/04.jpg",
        "alt": "Seventy Residence — residential interior view 04",
        "caption": "Photo 04 · Seventy Residence — Residential interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/05.jpg",
        "alt": "Seventy Residence — residential interior view 05",
        "caption": "Photo 05 · Seventy Residence — Residential interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/residence-70-2/06.jpg",
        "alt": "Seventy Residence — residential interior view 06",
        "caption": "Photo 06 · Seventy Residence — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/07.jpg",
        "alt": "Seventy Residence — residential interior view 07",
        "caption": "Photo 07 · Seventy Residence — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/08.jpg",
        "alt": "Seventy Residence — residential interior view 08",
        "caption": "Photo 08 · Seventy Residence — Residential interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/residence-70-2/09.jpg",
        "alt": "Seventy Residence — residential interior view 09",
        "caption": "Photo 09 · Seventy Residence — Residential interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/10.jpg",
        "alt": "Seventy Residence — residential interior view 10",
        "caption": "Photo 10 · Seventy Residence — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/residence-70-2/11.jpg",
        "alt": "Seventy Residence — residential interior view 11",
        "caption": "Photo 11 · Seventy Residence — Residential interior",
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
    "area": "Corporate fit-out",
    "year": "2024",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/swati-trinity/02.jpg",
    "coverAlt": "Open-plan corporate workspace with terrazzo flooring, terracotta workstation dividers, and linear LED lighting.",
    "aspect": "wide",
    "summary": "Corporate office with concrete-tone walls, terrazzo floors, custom workstation pods, glass cabins, and ceiling grids.",
    "brief": "End-to-end commercial fit-out covering factory-made modular desks, planter dividers, acoustic meeting rooms, data and electrical cabling, and multi-zone lighting.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/swati-trinity/02.jpg",
        "alt": "Open-plan corporate workspace with terrazzo flooring, terracotta workstation dividers, and linear LED lighting.",
        "caption": "Photo 01 · Swati Trinity — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/swati-trinity/01.jpg",
        "alt": "Swati Trinity — commercial interior view 02",
        "caption": "Photo 02 · Swati Trinity — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/03.jpg",
        "alt": "Swati Trinity — commercial interior view 03",
        "caption": "Photo 03 · Swati Trinity — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/swati-trinity/04.jpg",
        "alt": "Swati Trinity — commercial interior view 04",
        "caption": "Photo 04 · Swati Trinity — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/05.jpg",
        "alt": "Swati Trinity — commercial interior view 05",
        "caption": "Photo 05 · Swati Trinity — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/06.jpg",
        "alt": "Swati Trinity — commercial interior view 06",
        "caption": "Photo 06 · Swati Trinity — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/07.jpg",
        "alt": "Swati Trinity — commercial interior view 07",
        "caption": "Photo 07 · Swati Trinity — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/swati-trinity/08.jpg",
        "alt": "Swati Trinity — commercial interior view 08",
        "caption": "Photo 08 · Swati Trinity — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/09.jpg",
        "alt": "Swati Trinity — commercial interior view 09",
        "caption": "Photo 09 · Swati Trinity — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/10.jpg",
        "alt": "Swati Trinity — commercial interior view 10",
        "caption": "Photo 10 · Swati Trinity — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/11.jpg",
        "alt": "Swati Trinity — commercial interior view 11",
        "caption": "Photo 11 · Swati Trinity — Commercial interior",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/swati-trinity/12.jpg",
        "alt": "Swati Trinity — commercial interior view 12",
        "caption": "Photo 12 · Swati Trinity — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/swati-trinity/13.jpg",
        "alt": "Swati Trinity — commercial interior view 13",
        "caption": "Photo 13 · Swati Trinity — Commercial interior",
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
    "area": "Luxury residence",
    "year": "2025",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/skydeck-seasons/01.jpg",
    "coverAlt": "Living lounge with fluted vertical timber panelling, curved grey sofa, track ceiling lights, and full-height sheer drapery.",
    "aspect": "tall",
    "summary": "High-rise residence with fluted timber wall cladding, micro-cement ceilings, curved seating areas, and backlit marble vanity zones.",
    "brief": "Turnkey residential execution covering custom wall panelling, concealed track lighting, stone-clad bathrooms with sanitary fittings, factory-made wardrobes, and interior finishes.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/skydeck-seasons/01.jpg",
        "alt": "Living lounge with fluted vertical timber panelling, curved grey sofa, track ceiling lights, and full-height sheer drapery.",
        "caption": "Photo 01 · Skydeck Seasons — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/skydeck-seasons/02.jpg",
        "alt": "Skydeck Seasons — residential interior view 02",
        "caption": "Photo 02 · Skydeck Seasons — Residential interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/03.jpg",
        "alt": "Skydeck Seasons — residential interior view 03",
        "caption": "Photo 03 · Skydeck Seasons — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/04.jpg",
        "alt": "Skydeck Seasons — residential interior view 04",
        "caption": "Photo 04 · Skydeck Seasons — Residential interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/05.jpg",
        "alt": "Skydeck Seasons — residential interior view 05",
        "caption": "Photo 05 · Skydeck Seasons — Residential interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/06.jpg",
        "alt": "Skydeck Seasons — residential interior view 06",
        "caption": "Photo 06 · Skydeck Seasons — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/07.jpg",
        "alt": "Skydeck Seasons — residential interior view 07",
        "caption": "Photo 07 · Skydeck Seasons — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/08.jpg",
        "alt": "Skydeck Seasons — residential interior view 08",
        "caption": "Photo 08 · Skydeck Seasons — Residential interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/09.jpg",
        "alt": "Skydeck Seasons — residential interior view 09",
        "caption": "Photo 09 · Skydeck Seasons — Residential interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/10.jpg",
        "alt": "Skydeck Seasons — residential interior view 10",
        "caption": "Photo 10 · Skydeck Seasons — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/11.jpg",
        "alt": "Skydeck Seasons — residential interior view 11",
        "caption": "Photo 11 · Skydeck Seasons — Residential interior",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/skydeck-seasons/12.jpg",
        "alt": "Skydeck Seasons — residential interior view 12",
        "caption": "Photo 12 · Skydeck Seasons — Residential interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/13.jpg",
        "alt": "Skydeck Seasons — residential interior view 13",
        "caption": "Photo 13 · Skydeck Seasons — Residential interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/skydeck-seasons/14.jpg",
        "alt": "Skydeck Seasons — residential interior view 14",
        "caption": "Photo 14 · Skydeck Seasons — Residential interior",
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
    "area": "Clubhouse and venues",
    "year": "2024",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/club-o7/02.jpg",
    "coverAlt": "Glazed clubhouse pavilion illuminated at dusk across a manicured lawn.",
    "aspect": "wide",
    "summary": "Clubhouse and hospitality complex with dining pavilions, lounges, fitness interiors, timber walkways, and arrival gates.",
    "brief": "Large-scale hospitality execution covering civil paving, timber walkways, lounge and dining fit-outs, glazed pavilions, exterior lighting, and coordinated MEP (Mechanical, Electrical and Plumbing) works.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/club-o7/02.jpg",
        "alt": "Glazed clubhouse pavilion illuminated at dusk across a manicured lawn.",
        "caption": "Photo 01 · Club O7 — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/club-o7/01.jpg",
        "alt": "Club O7 — hospitality interior view 02",
        "caption": "Photo 02 · Club O7 — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/03.jpg",
        "alt": "Club O7 — hospitality interior view 03",
        "caption": "Photo 03 · Club O7 — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/04.jpg",
        "alt": "Club O7 — hospitality interior view 04",
        "caption": "Photo 04 · Club O7 — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/05.jpg",
        "alt": "Club O7 — hospitality interior view 05",
        "caption": "Photo 05 · Club O7 — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/06.jpg",
        "alt": "Club O7 — hospitality interior view 06",
        "caption": "Photo 06 · Club O7 — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/07.jpg",
        "alt": "Club O7 — hospitality interior view 07",
        "caption": "Photo 07 · Club O7 — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/08.jpg",
        "alt": "Club O7 — hospitality interior view 08",
        "caption": "Photo 08 · Club O7 — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/09.jpg",
        "alt": "Club O7 — hospitality interior view 09",
        "caption": "Photo 09 · Club O7 — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/10.jpg",
        "alt": "Club O7 — hospitality interior view 10",
        "caption": "Photo 10 · Club O7 — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/11.jpg",
        "alt": "Club O7 — hospitality interior view 11",
        "caption": "Photo 11 · Club O7 — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/12.jpg",
        "alt": "Club O7 — hospitality interior view 12",
        "caption": "Photo 12 · Club O7 — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/13.jpg",
        "alt": "Club O7 — hospitality interior view 13",
        "caption": "Photo 13 · Club O7 — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/14.jpg",
        "alt": "Club O7 — hospitality interior view 14",
        "caption": "Photo 14 · Club O7 — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/15.jpg",
        "alt": "Club O7 — hospitality interior view 15",
        "caption": "Photo 15 · Club O7 — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/club-o7/16.jpg",
        "alt": "Club O7 — hospitality interior view 16",
        "caption": "Photo 16 · Club O7 — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/club-o7/17.jpg",
        "alt": "Club O7 — hospitality interior view 17",
        "caption": "Photo 17 · Club O7 — Hospitality interior",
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
    "area": "Full turnkey execution",
    "year": "2017",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/ab-mehta-residence/01.jpg",
    "coverAlt": "Layered living and dining hall with textured grey stone walls, dark marble coffee table, and warm lighting.",
    "aspect": "wide",
    "summary": "Residence with horizontal stone-clad walls, solid-wood doors, custom study shelving, and patterned flooring transitions.",
    "brief": "Turnkey execution covering textured wall cladding, custom timber joinery, concealed air conditioning grilles, integrated lighting, and custom study desks.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/ab-mehta-residence/01.jpg",
        "alt": "Layered living and dining hall with textured grey stone walls, dark marble coffee table, and warm lighting.",
        "caption": "Photo 01 · AB Mehta Residence — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/ab-mehta-residence/02.jpg",
        "alt": "AB Mehta Residence — residential interior view 02",
        "caption": "Photo 02 · AB Mehta Residence — Residential interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ab-mehta-residence/03.jpg",
        "alt": "AB Mehta Residence — residential interior view 03",
        "caption": "Photo 03 · AB Mehta Residence — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ab-mehta-residence/04.jpg",
        "alt": "AB Mehta Residence — residential interior view 04",
        "caption": "Photo 04 · AB Mehta Residence — Residential interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ab-mehta-residence/05.jpg",
        "alt": "AB Mehta Residence — residential interior view 05",
        "caption": "Photo 05 · AB Mehta Residence — Residential interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ab-mehta-residence/06.jpg",
        "alt": "AB Mehta Residence — residential interior view 06",
        "caption": "Photo 06 · AB Mehta Residence — Residential interior",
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
    "area": "Dessert bar and café",
    "year": "2026",
    "delivery": "Retail & Showroom turnkey (01–06)",
    "coverImage": "/images/projects/huber-and-holly/06.jpg",
    "coverAlt": "Boutique ice cream café interior with metal divider screens, globe pendant lamps, and arched street windows.",
    "aspect": "wide",
    "summary": "Dessert café with custom service counters, vertical steel screens, globe pendant lights, and stone flooring.",
    "brief": "Hospitality fit-out built for daily operations, covering custom service counters, stainless equipment coordination, glazed facade frames, electrical and plumbing lines, and seating layouts.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/huber-and-holly/06.jpg",
        "alt": "Boutique ice cream café interior with metal divider screens, globe pendant lamps, and arched street windows.",
        "caption": "Photo 01 · Huber & Holly — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/huber-and-holly/01.jpg",
        "alt": "Huber & Holly — hospitality interior view 02",
        "caption": "Photo 02 · Huber & Holly — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/02.jpg",
        "alt": "Huber & Holly — hospitality interior view 03",
        "caption": "Photo 03 · Huber & Holly — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/03.jpg",
        "alt": "Huber & Holly — hospitality interior view 04",
        "caption": "Photo 04 · Huber & Holly — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/04.jpg",
        "alt": "Huber & Holly — hospitality interior view 05",
        "caption": "Photo 05 · Huber & Holly — Hospitality interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/huber-and-holly/05.jpg",
        "alt": "Huber & Holly — hospitality interior view 06",
        "caption": "Photo 06 · Huber & Holly — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/07.jpg",
        "alt": "Huber & Holly — hospitality interior view 07",
        "caption": "Photo 07 · Huber & Holly — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/08.jpg",
        "alt": "Huber & Holly — hospitality interior view 08",
        "caption": "Photo 08 · Huber & Holly — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/09.jpg",
        "alt": "Huber & Holly — hospitality interior view 09",
        "caption": "Photo 09 · Huber & Holly — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/10.jpg",
        "alt": "Huber & Holly — hospitality interior view 10",
        "caption": "Photo 10 · Huber & Holly — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/huber-and-holly/11.jpg",
        "alt": "Huber & Holly — hospitality interior view 11",
        "caption": "Photo 11 · Huber & Holly — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/12.jpg",
        "alt": "Huber & Holly — hospitality interior view 12",
        "caption": "Photo 12 · Huber & Holly — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/13.jpg",
        "alt": "Huber & Holly — hospitality interior view 13",
        "caption": "Photo 13 · Huber & Holly — Hospitality interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/huber-and-holly/14.jpg",
        "alt": "Huber & Holly — hospitality interior view 14",
        "caption": "Photo 14 · Huber & Holly — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/huber-and-holly/15.jpg",
        "alt": "Huber & Holly — hospitality interior view 15",
        "caption": "Photo 15 · Huber & Holly — Hospitality interior",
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
    "sectorLabel": "Retail & Showroom",
    "location": "Ahmedabad",
    "area": "Flagship boutique",
    "year": "2025",
    "delivery": "Retail & Showroom turnkey (01–06)",
    "coverImage": "/images/projects/amama-jewellers/07.jpg",
    "coverAlt": "Luxury jewellery boutique with warm beige niches, custom curved display pedestals, and brass showcase framing.",
    "aspect": "tall",
    "summary": "Jewellery showroom built with arched plaster niches, brass-framed display cases, curved pedestals, and focused showcase lighting.",
    "brief": "Retail & Showroom execution covering seamless plaster finishes, custom glass and metal display cases, focused showcase lighting, factory-made cabinetry, and final quality checks.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/amama-jewellers/07.jpg",
        "alt": "Luxury jewellery boutique with warm beige niches, custom curved display pedestals, and brass showcase framing.",
        "caption": "Photo 01 · AMAMA Jewellers — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/amama-jewellers/01.jpg",
        "alt": "AMAMA Jewellers — retail interior view 02",
        "caption": "Photo 02 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/amama-jewellers/02.jpg",
        "alt": "AMAMA Jewellers — retail interior view 03",
        "caption": "Photo 03 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/03.jpg",
        "alt": "AMAMA Jewellers — retail interior view 04",
        "caption": "Photo 04 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/04.jpg",
        "alt": "AMAMA Jewellers — retail interior view 05",
        "caption": "Photo 05 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/amama-jewellers/05.jpg",
        "alt": "AMAMA Jewellers — retail interior view 06",
        "caption": "Photo 06 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/06.jpg",
        "alt": "AMAMA Jewellers — retail interior view 07",
        "caption": "Photo 07 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/08.jpg",
        "alt": "AMAMA Jewellers — retail interior view 08",
        "caption": "Photo 08 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/amama-jewellers/09.jpg",
        "alt": "AMAMA Jewellers — retail interior view 09",
        "caption": "Photo 09 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/amama-jewellers/10.jpg",
        "alt": "AMAMA Jewellers — retail interior view 10",
        "caption": "Photo 10 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/amama-jewellers/11.jpg",
        "alt": "AMAMA Jewellers — retail interior view 11",
        "caption": "Photo 11 · AMAMA Jewellers — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/amama-jewellers/12.jpg",
        "alt": "AMAMA Jewellers — retail interior view 12",
        "caption": "Photo 12 · AMAMA Jewellers — Retail & Showroom interior",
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
    "area": "Executive office",
    "year": "2024",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/torral-office/06.jpg",
    "coverAlt": "Executive office suite with slatted timber ceiling, framed glass partitions, and bespoke lounge furniture.",
    "aspect": "wide",
    "summary": "Executive office featuring fluted walnut panelling, black-framed acoustic glass partitions, slatted ceilings, and custom desks.",
    "brief": "Turnkey office execution covering timber wall cladding, modular glass partitions, custom executive desks, concealed air conditioning diffusers, and integrated lighting controls.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/torral-office/06.jpg",
        "alt": "Executive office suite with slatted timber ceiling, framed glass partitions, and bespoke lounge furniture.",
        "caption": "Photo 01 · Torral Office — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/torral-office/01.jpg",
        "alt": "Torral Office — commercial interior view 02",
        "caption": "Photo 02 · Torral Office — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/02.jpg",
        "alt": "Torral Office — commercial interior view 03",
        "caption": "Photo 03 · Torral Office — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/torral-office/03.jpg",
        "alt": "Torral Office — commercial interior view 04",
        "caption": "Photo 04 · Torral Office — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/04.jpg",
        "alt": "Torral Office — commercial interior view 05",
        "caption": "Photo 05 · Torral Office — Commercial interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/torral-office/05.jpg",
        "alt": "Torral Office — commercial interior view 06",
        "caption": "Photo 06 · Torral Office — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/07.jpg",
        "alt": "Torral Office — commercial interior view 07",
        "caption": "Photo 07 · Torral Office — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/torral-office/08.jpg",
        "alt": "Torral Office — commercial interior view 08",
        "caption": "Photo 08 · Torral Office — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/09.jpg",
        "alt": "Torral Office — commercial interior view 09",
        "caption": "Photo 09 · Torral Office — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/10.jpg",
        "alt": "Torral Office — commercial interior view 10",
        "caption": "Photo 10 · Torral Office — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/11.jpg",
        "alt": "Torral Office — commercial interior view 11",
        "caption": "Photo 11 · Torral Office — Commercial interior",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/torral-office/12.jpg",
        "alt": "Torral Office — commercial interior view 12",
        "caption": "Photo 12 · Torral Office — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/torral-office/13.jpg",
        "alt": "Torral Office — commercial interior view 13",
        "caption": "Photo 13 · Torral Office — Commercial interior",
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
    "area": "Custom residence",
    "year": "2017",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/anil-jain-residence/01.jpg",
    "coverAlt": "Curved timber-clad lounge and custom staircase illuminated by warm indirect lighting.",
    "aspect": "wide",
    "summary": "Custom residence featuring curved brick-and-timber feature walls, handcrafted staircases, wooden kitchens, and calm bedroom suites.",
    "brief": "Residential execution covering curved workshop-built joinery, custom kitchen islands, concealed cove lighting, stone bathroom vanities, and durable timber finishes.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/anil-jain-residence/01.jpg",
        "alt": "Curved timber-clad lounge and custom staircase illuminated by warm indirect lighting.",
        "caption": "Photo 01 · Anil Jain Residence — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/anil-jain-residence/02.jpg",
        "alt": "Anil Jain Residence — residential interior view 02",
        "caption": "Photo 02 · Anil Jain Residence — Residential interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/anil-jain-residence/03.jpg",
        "alt": "Anil Jain Residence — residential interior view 03",
        "caption": "Photo 03 · Anil Jain Residence — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/anil-jain-residence/04.jpg",
        "alt": "Anil Jain Residence — residential interior view 04",
        "caption": "Photo 04 · Anil Jain Residence — Residential interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/anil-jain-residence/05.jpg",
        "alt": "Anil Jain Residence — residential interior view 05",
        "caption": "Photo 05 · Anil Jain Residence — Residential interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/anil-jain-residence/06.jpg",
        "alt": "Anil Jain Residence — residential interior view 06",
        "caption": "Photo 06 · Anil Jain Residence — Residential interior",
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
    "sectorLabel": "Retail & Showroom",
    "location": "Ahmedabad",
    "area": "Bathware showroom",
    "year": "2026",
    "delivery": "Retail & Showroom turnkey (01–06)",
    "coverImage": "/images/projects/artivo-gallery/07.jpg",
    "coverAlt": "Contemporary bathware showroom displaying wall-mounted fittings on warm timber panels with recessed lighting.",
    "aspect": "wide",
    "summary": "Bathware and sanitary showroom integrating working plumbing wall displays, timber mock-ups, and clean tile backdrops.",
    "brief": "Showroom fit-out covering plumbing rough-ins and sanitary mounting panels, custom vanity joinery, textured wall tiling, illuminated signage, and zoned display lighting.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/artivo-gallery/07.jpg",
        "alt": "Contemporary bathware showroom displaying wall-mounted fittings on warm timber panels with recessed lighting.",
        "caption": "Photo 01 · Artivo Gallery — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/artivo-gallery/01.jpg",
        "alt": "Artivo Gallery — retail interior view 02",
        "caption": "Photo 02 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/artivo-gallery/02.jpg",
        "alt": "Artivo Gallery — retail interior view 03",
        "caption": "Photo 03 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/artivo-gallery/03.jpg",
        "alt": "Artivo Gallery — retail interior view 04",
        "caption": "Photo 04 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/04.jpg",
        "alt": "Artivo Gallery — retail interior view 05",
        "caption": "Photo 05 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/05.jpg",
        "alt": "Artivo Gallery — retail interior view 06",
        "caption": "Photo 06 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/06.jpg",
        "alt": "Artivo Gallery — retail interior view 07",
        "caption": "Photo 07 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/artivo-gallery/08.jpg",
        "alt": "Artivo Gallery — retail interior view 08",
        "caption": "Photo 08 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/artivo-gallery/09.jpg",
        "alt": "Artivo Gallery — retail interior view 09",
        "caption": "Photo 09 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/10.jpg",
        "alt": "Artivo Gallery — retail interior view 10",
        "caption": "Photo 10 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/artivo-gallery/11.jpg",
        "alt": "Artivo Gallery — retail interior view 11",
        "caption": "Photo 11 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "tall"
      },
      {
        "src": "/images/projects/artivo-gallery/12.jpg",
        "alt": "Artivo Gallery — retail interior view 12",
        "caption": "Photo 12 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/13.jpg",
        "alt": "Artivo Gallery — retail interior view 13",
        "caption": "Photo 13 · Artivo Gallery — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/artivo-gallery/14.jpg",
        "alt": "Artivo Gallery — retail interior view 14",
        "caption": "Photo 14 · Artivo Gallery — Retail & Showroom interior",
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
    "area": "Café and bakery",
    "year": "2026",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/gaya-cafe/05.jpg",
    "coverAlt": "Bright artisan café counter with glass pastry display, arched wall trims, and warm wooden seating.",
    "aspect": "wide",
    "summary": "Neighbourhood café and bakery with arched brass wall trims, tiled back-bar walls, lit pastry counters, and custom booth seating.",
    "brief": "Turnkey hospitality fit-out covering civil finishes, glazed frontages, refrigeration and electrical rough-ins, custom dining furniture, textured wall tiles, and pendant lighting.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/gaya-cafe/05.jpg",
        "alt": "Bright artisan café counter with glass pastry display, arched wall trims, and warm wooden seating.",
        "caption": "Photo 01 · Gaya Cafe — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/gaya-cafe/01.jpg",
        "alt": "Gaya Café — hospitality interior view 02",
        "caption": "Photo 02 · Gaya Cafe — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/02.jpg",
        "alt": "Gaya Café — hospitality interior view 03",
        "caption": "Photo 03 · Gaya Cafe — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/03.jpg",
        "alt": "Gaya Café — hospitality interior view 04",
        "caption": "Photo 04 · Gaya Cafe — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/04.jpg",
        "alt": "Gaya Café — hospitality interior view 05",
        "caption": "Photo 05 · Gaya Cafe — Hospitality interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/gaya-cafe/06.jpg",
        "alt": "Gaya Café — hospitality interior view 06",
        "caption": "Photo 06 · Gaya Cafe — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/07.jpg",
        "alt": "Gaya Café — hospitality interior view 07",
        "caption": "Photo 07 · Gaya Cafe — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/08.jpg",
        "alt": "Gaya Café — hospitality interior view 08",
        "caption": "Photo 08 · Gaya Cafe — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/gaya-cafe/09.jpg",
        "alt": "Gaya Café — hospitality interior view 09",
        "caption": "Photo 09 · Gaya Cafe — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/10.jpg",
        "alt": "Gaya Café — hospitality interior view 10",
        "caption": "Photo 10 · Gaya Cafe — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/11.jpg",
        "alt": "Gaya Café — hospitality interior view 11",
        "caption": "Photo 11 · Gaya Cafe — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/12.jpg",
        "alt": "Gaya Café — hospitality interior view 12",
        "caption": "Photo 12 · Gaya Cafe — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/gaya-cafe/13.jpg",
        "alt": "Gaya Café — hospitality interior view 13",
        "caption": "Photo 13 · Gaya Cafe — Hospitality interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/gaya-cafe/14.jpg",
        "alt": "Gaya Café — hospitality interior view 14",
        "caption": "Photo 14 · Gaya Cafe — Hospitality interior",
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
    "area": "Corporate campus",
    "year": "2017",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/dahej-torrent/04.jpg",
    "coverAlt": "Daylit executive floor overlooking water with custom wooden workstations and full-height glazing.",
    "aspect": "wide",
    "summary": "Corporate campus interiors covering open workstations, conference rooms, auditorium seating, and waterfront glass cabins.",
    "brief": "Commercial execution across corporate floors including custom boardroom tables, acoustic wall panelling, false ceilings, electrical and networking cabling, and factory-made storage.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/dahej-torrent/04.jpg",
        "alt": "Daylit executive floor overlooking water with custom wooden workstations and full-height glazing.",
        "caption": "Photo 01 · Dahej Torrent — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/dahej-torrent/01.jpg",
        "alt": "Dahej Torrent — commercial interior view 02",
        "caption": "Photo 02 · Dahej Torrent — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/02.jpg",
        "alt": "Dahej Torrent — commercial interior view 03",
        "caption": "Photo 03 · Dahej Torrent — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/dahej-torrent/03.jpg",
        "alt": "Dahej Torrent — commercial interior view 04",
        "caption": "Photo 04 · Dahej Torrent — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/05.jpg",
        "alt": "Dahej Torrent — commercial interior view 05",
        "caption": "Photo 05 · Dahej Torrent — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/06.jpg",
        "alt": "Dahej Torrent — commercial interior view 06",
        "caption": "Photo 06 · Dahej Torrent — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/07.jpg",
        "alt": "Dahej Torrent — commercial interior view 07",
        "caption": "Photo 07 · Dahej Torrent — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/dahej-torrent/08.jpg",
        "alt": "Dahej Torrent — commercial interior view 08",
        "caption": "Photo 08 · Dahej Torrent — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/09.jpg",
        "alt": "Dahej Torrent — commercial interior view 09",
        "caption": "Photo 09 · Dahej Torrent — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/10.jpg",
        "alt": "Dahej Torrent — commercial interior view 10",
        "caption": "Photo 10 · Dahej Torrent — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/11.jpg",
        "alt": "Dahej Torrent — commercial interior view 11",
        "caption": "Photo 11 · Dahej Torrent — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/dahej-torrent/12.jpg",
        "alt": "Dahej Torrent — commercial interior view 12",
        "caption": "Photo 12 · Dahej Torrent — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/13.jpg",
        "alt": "Dahej Torrent — commercial interior view 13",
        "caption": "Photo 13 · Dahej Torrent — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/14.jpg",
        "alt": "Dahej Torrent — commercial interior view 14",
        "caption": "Photo 14 · Dahej Torrent — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/dahej-torrent/15.jpg",
        "alt": "Dahej Torrent — commercial interior view 15",
        "caption": "Photo 15 · Dahej Torrent — Commercial interior",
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
    "area": "Restaurant fit-out",
    "year": "2024",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/havmor-motera/07.jpg",
    "coverAlt": "Restaurant interior featuring slatted timber ceilings, black steel-framed wooden partitions, and decorative wheel motifs.",
    "aspect": "tall",
    "summary": "Restaurant interior featuring custom steel-and-timber dividers, slatted wood ceilings, patterned stone floors, and warm lighting.",
    "brief": "Turnkey restaurant execution covering custom timber partitions, acoustic slat ceilings, custom booths and dining tables, concealed MEP (Mechanical, Electrical and Plumbing) works, and durable finishes.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/havmor-motera/07.jpg",
        "alt": "Restaurant interior featuring slatted timber ceilings, black steel-framed wooden partitions, and decorative wheel motifs.",
        "caption": "Photo 01 · Havmor Motera — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/havmor-motera/01.jpg",
        "alt": "Havmor Motera — hospitality interior view 02",
        "caption": "Photo 02 · Havmor Motera — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/havmor-motera/02.jpg",
        "alt": "Havmor Motera — hospitality interior view 03",
        "caption": "Photo 03 · Havmor Motera — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/03.jpg",
        "alt": "Havmor Motera — hospitality interior view 04",
        "caption": "Photo 04 · Havmor Motera — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/04.jpg",
        "alt": "Havmor Motera — hospitality interior view 05",
        "caption": "Photo 05 · Havmor Motera — Hospitality interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/havmor-motera/05.jpg",
        "alt": "Havmor Motera — hospitality interior view 06",
        "caption": "Photo 06 · Havmor Motera — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/06.jpg",
        "alt": "Havmor Motera — hospitality interior view 07",
        "caption": "Photo 07 · Havmor Motera — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/08.jpg",
        "alt": "Havmor Motera — hospitality interior view 08",
        "caption": "Photo 08 · Havmor Motera — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/havmor-motera/09.jpg",
        "alt": "Havmor Motera — hospitality interior view 09",
        "caption": "Photo 09 · Havmor Motera — Hospitality interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/10.jpg",
        "alt": "Havmor Motera — hospitality interior view 10",
        "caption": "Photo 10 · Havmor Motera — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/havmor-motera/11.jpg",
        "alt": "Havmor Motera — hospitality interior view 11",
        "caption": "Photo 11 · Havmor Motera — Hospitality interior",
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
    "sectorLabel": "Retail & Showroom",
    "location": "Ahmedabad",
    "area": "Showroom fit-out",
    "year": "2024",
    "delivery": "Retail & Showroom turnkey (01–06)",
    "coverImage": "/images/projects/chandulal-showroom/02.jpg",
    "coverAlt": "Retail bathware showroom with dark ceiling bays, circular mirror installations, and illuminated fixture displays.",
    "aspect": "wide",
    "summary": "Bathware and sanitary showroom with backlit circular mirrors, modular fixture display bays, and dark ceiling bays.",
    "brief": "Turnkey retail execution covering facade cladding and signage, working plumbing display bays, electrical and mirror lighting circuits, tiled mock-up zones, and custom counters.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/chandulal-showroom/02.jpg",
        "alt": "Retail bathware showroom with dark ceiling bays, circular mirror installations, and illuminated fixture displays.",
        "caption": "Photo 01 · Chandulal & Sons — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/chandulal-showroom/01.jpg",
        "alt": "Chandulal & Sons — retail interior view 02",
        "caption": "Photo 02 · Chandulal & Sons — Retail & Showroom interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/chandulal-showroom/03.jpg",
        "alt": "Chandulal & Sons — retail interior view 03",
        "caption": "Photo 03 · Chandulal & Sons — Retail & Showroom interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/chandulal-showroom/04.jpg",
        "alt": "Chandulal & Sons — retail interior view 04",
        "caption": "Photo 04 · Chandulal & Sons — Retail & Showroom interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/chandulal-showroom/05.jpg",
        "alt": "Chandulal & Sons — retail interior view 05",
        "caption": "Photo 05 · Chandulal & Sons — Retail & Showroom interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/chandulal-showroom/06.jpg",
        "alt": "Chandulal & Sons — retail interior view 06",
        "caption": "Photo 06 · Chandulal & Sons — Retail & Showroom interior",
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
    "area": "Healthcare and office",
    "year": "2024",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/nimmya-ahmedabad/01.jpg",
    "coverAlt": "Sunlit healthcare waiting lounge with modular upholstered seating, timber ceiling accents, and wide windows.",
    "aspect": "wide",
    "summary": "Healthcare and office facility combining sunlit waiting lounges, consultation rooms, clinical procedure rooms, and wood-slat ceilings.",
    "brief": "Institutional fit-out covering hygienic flooring and wall surfaces, electrical and air conditioning coordination for clinical rooms, custom reception and waiting furniture, and acoustic consultation cabins.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/nimmya-ahmedabad/01.jpg",
        "alt": "Sunlit healthcare waiting lounge with modular upholstered seating, timber ceiling accents, and wide windows.",
        "caption": "Photo 01 · Nimmya — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/02.jpg",
        "alt": "Nimmya — commercial interior view 02",
        "caption": "Photo 02 · Nimmya — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/03.jpg",
        "alt": "Nimmya — commercial interior view 03",
        "caption": "Photo 03 · Nimmya — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/04.jpg",
        "alt": "Nimmya — commercial interior view 04",
        "caption": "Photo 04 · Nimmya — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/05.jpg",
        "alt": "Nimmya — commercial interior view 05",
        "caption": "Photo 05 · Nimmya — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/06.jpg",
        "alt": "Nimmya — commercial interior view 06",
        "caption": "Photo 06 · Nimmya — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/07.jpg",
        "alt": "Nimmya — commercial interior view 07",
        "caption": "Photo 07 · Nimmya — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/08.jpg",
        "alt": "Nimmya — commercial interior view 08",
        "caption": "Photo 08 · Nimmya — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/09.jpg",
        "alt": "Nimmya — commercial interior view 09",
        "caption": "Photo 09 · Nimmya — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/10.jpg",
        "alt": "Nimmya — commercial interior view 10",
        "caption": "Photo 10 · Nimmya — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/11.jpg",
        "alt": "Nimmya — commercial interior view 11",
        "caption": "Photo 11 · Nimmya — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/nimmya-ahmedabad/12.jpg",
        "alt": "Nimmya — commercial interior view 12",
        "caption": "Photo 12 · Nimmya — Commercial interior",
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
    "area": "Residential fit-out",
    "year": "2022",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/olive-greens/07.jpg",
    "coverAlt": "Compact study desk and custom veneer cabinetry framed beside slatted window blinds.",
    "aspect": "tall",
    "summary": "Urban residence with warm walnut cabinetry, custom bedroom headboards, stone-top bars, and fitted seating areas.",
    "brief": "Turnkey apartment execution covering modular wardrobes, custom study units, veneer wall cladding, lighting layouts, and fitted bedroom and living room joinery.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/olive-greens/07.jpg",
        "alt": "Compact study desk and custom veneer cabinetry framed beside slatted window blinds.",
        "caption": "Photo 01 · Olive Greens — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/olive-greens/01.jpg",
        "alt": "Olive Greens — residential interior view 02",
        "caption": "Photo 02 · Olive Greens — Residential interior",
        "tag": "Millwork & Craft",
        "span": "tall"
      },
      {
        "src": "/images/projects/olive-greens/02.jpg",
        "alt": "Olive Greens — residential interior view 03",
        "caption": "Photo 03 · Olive Greens — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/03.jpg",
        "alt": "Olive Greens — residential interior view 04",
        "caption": "Photo 04 · Olive Greens — Residential interior",
        "tag": "Civil & Shell",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/04.jpg",
        "alt": "Olive Greens — residential interior view 05",
        "caption": "Photo 05 · Olive Greens — Residential interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/olive-greens/05.jpg",
        "alt": "Olive Greens — residential interior view 06",
        "caption": "Photo 06 · Olive Greens — Residential interior",
        "tag": "Millwork & Craft",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/06.jpg",
        "alt": "Olive Greens — residential interior view 07",
        "caption": "Photo 07 · Olive Greens — Residential interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/olive-greens/08.jpg",
        "alt": "Olive Greens — residential interior view 08",
        "caption": "Photo 08 · Olive Greens — Residential interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/olive-greens/09.jpg",
        "alt": "Olive Greens — residential interior view 09",
        "caption": "Photo 09 · Olive Greens — Residential interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/olive-greens/10.jpg",
        "alt": "Olive Greens — residential interior view 10",
        "caption": "Photo 10 · Olive Greens — Residential interior",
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
    "area": "Restaurant fit-out",
    "year": "2016",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/ankur-havmor/03.jpg",
    "coverAlt": "Spacious restaurant dining hall with warm timber wall panels, pendant lighting, and upholstered dining chairs.",
    "aspect": "wide",
    "summary": "High-capacity restaurant with textured wall panels, metal-and-glass mezzanine screens, custom booth seating, and warm lighting.",
    "brief": "Complete hospitality fit-out managed by one team, covering civil flooring, dining furniture, decorative glass partitions, kitchen utility coordination, and acoustic ceilings.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/ankur-havmor/03.jpg",
        "alt": "Spacious restaurant dining hall with warm timber wall panels, pendant lighting, and upholstered dining chairs.",
        "caption": "Photo 01 · Ankur Havmor — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/ankur-havmor/01.jpg",
        "alt": "Ankur Havmor — hospitality interior view 02",
        "caption": "Photo 02 · Ankur Havmor — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/02.jpg",
        "alt": "Ankur Havmor — hospitality interior view 03",
        "caption": "Photo 03 · Ankur Havmor — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ankur-havmor/04.jpg",
        "alt": "Ankur Havmor — hospitality interior view 04",
        "caption": "Photo 04 · Ankur Havmor — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/05.jpg",
        "alt": "Ankur Havmor — hospitality interior view 05",
        "caption": "Photo 05 · Ankur Havmor — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/06.jpg",
        "alt": "Ankur Havmor — hospitality interior view 06",
        "caption": "Photo 06 · Ankur Havmor — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/07.jpg",
        "alt": "Ankur Havmor — hospitality interior view 07",
        "caption": "Photo 07 · Ankur Havmor — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ankur-havmor/08.jpg",
        "alt": "Ankur Havmor — hospitality interior view 08",
        "caption": "Photo 08 · Ankur Havmor — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/09.jpg",
        "alt": "Ankur Havmor — hospitality interior view 09",
        "caption": "Photo 09 · Ankur Havmor — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/10.jpg",
        "alt": "Ankur Havmor — hospitality interior view 10",
        "caption": "Photo 10 · Ankur Havmor — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/11.jpg",
        "alt": "Ankur Havmor — hospitality interior view 11",
        "caption": "Photo 11 · Ankur Havmor — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/ankur-havmor/12.jpg",
        "alt": "Ankur Havmor — hospitality interior view 12",
        "caption": "Photo 12 · Ankur Havmor — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/13.jpg",
        "alt": "Ankur Havmor — hospitality interior view 13",
        "caption": "Photo 13 · Ankur Havmor — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/ankur-havmor/14.jpg",
        "alt": "Ankur Havmor — hospitality interior view 14",
        "caption": "Photo 14 · Ankur Havmor — Hospitality interior",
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
    "area": "Open-air venue",
    "year": "2013",
    "delivery": "Civil, MEP and outdoor works",
    "coverImage": "/images/projects/aman-party-plot/01.jpg",
    "coverAlt": "Monumental illuminated entrance gateway opening onto a paved colonnade and open lawn at twilight.",
    "aspect": "wide",
    "summary": "Open-air event venue with an illuminated entrance gate, colonnaded walkways, decorative backlit screens, and lawn lighting.",
    "brief": "Outdoor hospitality execution covering boundary stone masonry, illuminated decorative screens, paved arrival courts, high-mast event lighting, and concealed utility lines across the grounds.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/aman-party-plot/01.jpg",
        "alt": "Monumental illuminated entrance gateway opening onto a paved colonnade and open lawn at twilight.",
        "caption": "Photo 01 · Aman Party Plot — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/aman-party-plot/02.jpg",
        "alt": "Aman Party Plot — hospitality interior view 02",
        "caption": "Photo 02 · Aman Party Plot — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/aman-party-plot/03.jpg",
        "alt": "Aman Party Plot — hospitality interior view 03",
        "caption": "Photo 03 · Aman Party Plot — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/aman-party-plot/04.jpg",
        "alt": "Aman Party Plot — hospitality interior view 04",
        "caption": "Photo 04 · Aman Party Plot — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/aman-party-plot/05.jpg",
        "alt": "Aman Party Plot — hospitality interior view 05",
        "caption": "Photo 05 · Aman Party Plot — Hospitality interior",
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
    "area": "Commercial office",
    "year": "2016",
    "delivery": "Civil, MEP and workstations",
    "coverImage": "/images/projects/corporate-workspace/01.jpg",
    "coverAlt": "Industrial-style commercial floor with exposed ceiling services, glass partitions, and concrete-finish workstation bays.",
    "aspect": "wide",
    "summary": "Industrial-style office floor pairing exposed painted ceiling services, concrete-finish workstation partitions, glass rooms, and bright storage.",
    "brief": "Turnkey commercial execution covering heavy-duty modular workstation partitions, exposed overhead ducting and cable trays, suspended linear lighting, glass meeting rooms, and durable flooring.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/corporate-workspace/01.jpg",
        "alt": "Industrial-style commercial floor with exposed ceiling services, glass partitions, and concrete-finish workstation bays.",
        "caption": "Photo 01 · Corporate Workspace — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/corporate-workspace/02.jpg",
        "alt": "Corporate Workspace — commercial interior view 02",
        "caption": "Photo 02 · Corporate Workspace — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/03.jpg",
        "alt": "Corporate Workspace — commercial interior view 03",
        "caption": "Photo 03 · Corporate Workspace — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/04.jpg",
        "alt": "Corporate Workspace — commercial interior view 04",
        "caption": "Photo 04 · Corporate Workspace — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/05.jpg",
        "alt": "Corporate Workspace — commercial interior view 05",
        "caption": "Photo 05 · Corporate Workspace — Commercial interior",
        "tag": "Interiors",
        "span": "tall"
      },
      {
        "src": "/images/projects/corporate-workspace/06.jpg",
        "alt": "Corporate Workspace — commercial interior view 06",
        "caption": "Photo 06 · Corporate Workspace — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/07.jpg",
        "alt": "Corporate Workspace — commercial interior view 07",
        "caption": "Photo 07 · Corporate Workspace — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/08.jpg",
        "alt": "Corporate Workspace — commercial interior view 08",
        "caption": "Photo 08 · Corporate Workspace — Commercial interior",
        "tag": "Civil & Shell",
        "span": "tall"
      },
      {
        "src": "/images/projects/corporate-workspace/09.jpg",
        "alt": "Corporate Workspace — commercial interior view 09",
        "caption": "Photo 09 · Corporate Workspace — Commercial interior",
        "tag": "Interiors",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/10.jpg",
        "alt": "Corporate Workspace — commercial interior view 10",
        "caption": "Photo 10 · Corporate Workspace — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/11.jpg",
        "alt": "Corporate Workspace — commercial interior view 11",
        "caption": "Photo 11 · Corporate Workspace — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/12.jpg",
        "alt": "Corporate Workspace — commercial interior view 12",
        "caption": "Photo 12 · Corporate Workspace — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/13.jpg",
        "alt": "Corporate Workspace — commercial interior view 13",
        "caption": "Photo 13 · Corporate Workspace — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/14.jpg",
        "alt": "Corporate Workspace — commercial interior view 14",
        "caption": "Photo 14 · Corporate Workspace — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/corporate-workspace/15.jpg",
        "alt": "Corporate Workspace — commercial interior view 15",
        "caption": "Photo 15 · Corporate Workspace — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/corporate-workspace/16.jpg",
        "alt": "Corporate Workspace — commercial interior view 16",
        "caption": "Photo 16 · Corporate Workspace — Commercial interior",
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
    "area": "Nightlife and lounge",
    "year": "2022",
    "delivery": "Full turnkey (01–06)",
    "coverImage": "/images/projects/lounge-bar/01.jpg",
    "coverAlt": "Mood-lit lounge seating alcove with perforated wall panels, circular ottomans, and concealed perimeter LEDs.",
    "aspect": "wide",
    "summary": "Lounge and bar featuring perforated backlit wall panels, an illuminated DJ console, custom booth seating, and mood lighting.",
    "brief": "Hospitality fit-out covering acoustic wall treatments, custom bar and console fabrication, programmable ceiling and cove LED lighting, flooring transitions, and upholstered seating.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/lounge-bar/01.jpg",
        "alt": "Mood-lit lounge seating alcove with perforated wall panels, circular ottomans, and concealed perimeter LEDs.",
        "caption": "Photo 01 · Lounge & Bar — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/lounge-bar/02.jpg",
        "alt": "Lounge & Bar — hospitality interior view 02",
        "caption": "Photo 02 · Lounge & Bar — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/03.jpg",
        "alt": "Lounge & Bar — hospitality interior view 03",
        "caption": "Photo 03 · Lounge & Bar — Hospitality interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/lounge-bar/04.jpg",
        "alt": "Lounge & Bar — hospitality interior view 04",
        "caption": "Photo 04 · Lounge & Bar — Hospitality interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/05.jpg",
        "alt": "Lounge & Bar — hospitality interior view 05",
        "caption": "Photo 05 · Lounge & Bar — Hospitality interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/06.jpg",
        "alt": "Lounge & Bar — hospitality interior view 06",
        "caption": "Photo 06 · Lounge & Bar — Hospitality interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/lounge-bar/07.jpg",
        "alt": "Lounge & Bar — hospitality interior view 07",
        "caption": "Photo 07 · Lounge & Bar — Hospitality interior",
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
    "area": "Studio showroom",
    "year": "2024",
    "delivery": "Retail & Showroom turnkey (01–06)",
    "coverImage": "/images/projects/the-wicker-studio/01.jpg",
    "coverAlt": "Studio showroom featuring steel-mesh display frames, warm feature brick walls, and woven lounge seating.",
    "aspect": "wide",
    "summary": "Outdoor-furniture showroom combining exposed brick accent walls, black steel display frames, colourful feature panels, and track lighting.",
    "brief": "Showroom execution covering brickwork feature panels, fabricated steel display frames, recessed and track lighting, floor inlays, and lounge display bays.",
    "disciplines": [
      "Site preparation and scheduling",
      "Civil and structural works",
      "MEP (Mechanical, Electrical and Plumbing)",
      "Custom joinery and factory-made furniture",
      "Interior finishes and glazing",
      "Quality checks and final handover"
    ],
    "gallery": [
      {
        "src": "/images/projects/the-wicker-studio/01.jpg",
        "alt": "Studio showroom featuring steel-mesh display frames, warm feature brick walls, and woven lounge seating.",
        "caption": "Photo 01 · The Wicker Studio — Main view",
        "tag": "Civil & Shell",
        "span": "hero"
      },
      {
        "src": "/images/projects/the-wicker-studio/02.jpg",
        "alt": "The Wicker Studio — commercial interior view 02",
        "caption": "Photo 02 · The Wicker Studio — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "wide"
      },
      {
        "src": "/images/projects/the-wicker-studio/03.jpg",
        "alt": "The Wicker Studio — commercial interior view 03",
        "caption": "Photo 03 · The Wicker Studio — Commercial interior",
        "tag": "Styling & MEP",
        "span": "square"
      },
      {
        "src": "/images/projects/the-wicker-studio/04.jpg",
        "alt": "The Wicker Studio — commercial interior view 04",
        "caption": "Photo 04 · The Wicker Studio — Commercial interior",
        "tag": "Civil & Shell",
        "span": "wide"
      },
      {
        "src": "/images/projects/the-wicker-studio/05.jpg",
        "alt": "The Wicker Studio — commercial interior view 05",
        "caption": "Photo 05 · The Wicker Studio — Commercial interior",
        "tag": "Interiors",
        "span": "wide"
      },
      {
        "src": "/images/projects/the-wicker-studio/06.jpg",
        "alt": "The Wicker Studio — commercial interior view 06",
        "caption": "Photo 06 · The Wicker Studio — Commercial interior",
        "tag": "Millwork & Craft",
        "span": "panorama"
      }
    ]
  }
];
