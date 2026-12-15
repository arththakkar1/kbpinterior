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

export interface DepartmentData {
  id: "architecture" | "interior" | "landscape" | "styling" | "visions";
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

export interface TurnkeyStep {
  id: "drawings" | "cost" | "build" | "keys";
  label: string;
  ariaLabel: string;
}

export const MENU_LINKS: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#work" },
  { label: "Departments", href: "#departments" },
  { label: "Realty", href: "#realty" },
  { label: "Construction", href: "#construction" },
  { label: "Visions", href: "https://hpad.co.in/visions/" },
  { label: "Learning", href: "#learning" },
  { label: "Oxygen", href: "#enquire" },
  { label: "Enquire", href: "#enquire", enquiryTab: "design" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Projects", href: "#work" },
  { label: "Departments", href: "#departments" },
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
    "An architecture and design studio in Ahmedabad, since 1989. Every project begins as a drawing.",
  ctaLabel: "View projects",
  caption: "KBP Interior, studio & courtyard",
};

export const DEPARTMENTS: DepartmentData[] = [
  {
    id: "architecture",
    number: "01 / 05",
    name: "Architecture",
    description: "Houses, courtyard homes and public buildings.",
    ctaLabel: "Open architecture",
    theme: "paper",
    paperColor: "#F4F9FD",
    bed: "dept-architecture",
    image: "/assets/img/dept3-architecture-1080.webp",
    imageAlt:
      "A two-storey house at blue hour, lit from within, palms along the terrace.",
    imageWidth: 1080,
    imageHeight: 810,
    enquireLabel: "Enquire about architecture",
    gallery: [
      {
        src: "/assets/img/ar-longview-1080.webp",
        alt: "Stacked concrete volumes among trees, seen from the garden.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/ar-brick-eave-1080.webp",
        alt: "A timber eave over a concrete wall, palms against the sky.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/ar-arched-aerial-1080.webp",
        alt: "Red tiled roofs in the fields at sunset, from the air.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/ar-house-of-the-sun-1080.webp",
        alt: "A big house across its lawn at dusk.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "interior",
    number: "02 / 05",
    name: "Interior",
    description: "Drawn with the building, not after it.",
    ctaLabel: "Open interior",
    theme: "paper",
    paperColor: "#F7F1EE",
    bed: "dept-interior",
    image: "/assets/img/dept3-interior-1080.webp",
    imageAlt:
      "A dining hall under a ring skylight: paper lanterns, charcoal counters, a red terrazzo floor.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about interior",
    gallery: [
      {
        src: "/assets/img/in-spring-bedroom-1080.webp",
        alt: "A bedroom in timber, a yellow chair by the glass.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/in-pavilion-vault-1080.webp",
        alt: "A vaulted living room with a glass chandelier.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/in-tree-court-living-1080.webp",
        alt: "A living room under timber beams, a paper lantern.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/in-sun-hall-1080.webp",
        alt: "A double-height hall of stone with a floating stair.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "landscape",
    number: "03 / 05",
    name: "Landscape",
    description: "Gardens and courtyards, drawn from the first sketch.",
    ctaLabel: "Open landscape",
    theme: "paper",
    paperColor: "#EFF3E6",
    bed: "dept-landscape",
    image: "/assets/img/dept3-landscape-1080.webp",
    imageAlt: "A rock-edged pond and layered planting in front of a glass house.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about landscape",
    gallery: [
      {
        src: "/assets/img/la-adobe-pond-1080.webp",
        alt: "A lily pond among palms.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/la-pavilion-court-1080.webp",
        alt: "A courtyard garden, a stone path between planted beds and water.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/la-green-hills-pond-1080.webp",
        alt: "A lily pond at the edge of the lawn, the house behind.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/la-tree-court-1080.webp",
        alt: "A table under an old tree in a farmhouse court.",
        width: 1080,
        height: 720,
      },
    ],
  },
  {
    id: "styling",
    number: "04 / 05",
    name: "Styling",
    description: "The final layer, after the interiors.",
    ctaLabel: "Open styling",
    theme: "paper",
    paperColor: "#F2F2F4",
    bed: "dept-styling",
    image: "/assets/img/dept3-styling-1080.webp",
    imageAlt:
      "A red dining room styled with brass, white tuberoses and a set table.",
    imageWidth: 1080,
    imageHeight: 720,
    enquireLabel: "Enquire about styling",
    gallery: [
      {
        src: "/assets/img/st-green-hills-bed-1080.webp",
        alt: "A canopy bed, sheer curtains to the garden.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/st-pond-dining-1080.webp",
        alt: "A dining room under a brass chandelier, glass to the garden.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/sty-materials-1080.webp",
        alt: "Hands over fabric swatches, drawings and a sample board.",
        width: 1080,
        height: 503,
      },
    ],
  },
  {
    id: "visions",
    number: "05 / 05",
    name: "Visions",
    description: "Stand inside a house before it is built.",
    ctaLabel: "Open visions",
    theme: "night",
    paperColor: "#0E0D10",
    bed: "dept-visions",
    image: "/assets/img/dept3-visions-1080.webp",
    imageAlt:
      "A client in a VR headset walks through his future home while the studio follows on the screen.",
    imageWidth: 1080,
    imageHeight: 734,
    drawerHref: "https://hpad.co.in/visions/",
    enquireLabel: "Enquire about visions",
    gallery: [
      {
        src: "/assets/img/vis-photo-3d-1080.webp",
        alt: "A photograph of a stool becoming a 3D object on the studio screen.",
        width: 1080,
        height: 1920,
      },
      {
        src: "/assets/img/lens-drawing-1080.webp",
        alt: "A line drawing of a living pavilion beside a pool.",
        width: 1080,
        height: 720,
      },
      {
        src: "/assets/img/lens-photo-1080.webp",
        alt: "The same living pavilion as built, beside its pool at blue hour.",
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

export const TURNKEY_STEPS: TurnkeyStep[] = [
  { id: "drawings", label: "Drawings", ariaLabel: "One set of drawings" },
  {
    id: "cost",
    label: "Fixed 15% margin",
    ariaLabel: "One fixed, open cost",
  },
  {
    id: "build",
    label: "Report every 15 days",
    ariaLabel: "One team that builds it",
  },
  { id: "keys", label: "Keys", ariaLabel: "The keys, handed over" },
];

export const DESIGN_SCOPES = [
  { value: "Architecture", label: "Architecture" },
  { value: "Interior", label: "Interior" },
  { value: "Landscape", label: "Landscape" },
  { value: "Styling", label: "Styling" },
  { value: "Visions (3D and VR)", label: "Visions" },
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
