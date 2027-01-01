import type { MobileAspectRatio } from "@/lib/mobile-aspect";

export interface KitchenNavLink {
  label: string;
  href: `#${string}`;
}

export interface PhilosophyTab {
  id: "pure" | "urban" | "monolith" | "classic";
  code: string;
  label: string;
  headline: string;
  summary: string;
  traits: string[];
  moduleGrid: string;
  worktopProfile: string;
  revealGap: string;
  image: string;
  mobileAspect?: MobileAspectRatio;
  alt: string;
}

export type KitchenLayoutType =
  | "Island"
  | "L-Shape"
  | "Parallel"
  | "U-Shape"
  | "G-Shape";

export interface KitchenSystem {
  id: string;
  code: string;
  name: string;
  category: KitchenLayoutType;
  tagline: string;
  summary: string;
  footprint: string;
  counterHeight: string;
  carcassSpec: string;
  hardwareSpec: string;
  ergonomics: {
    label: string;
    detail: string;
  }[];
  recommendedFinishes: string[];
  image: string;
  mobileAspect?: MobileAspectRatio;
  alt: string;
  gallery: string[];
}

export interface MaterialSwatch {
  id: string;
  code: string;
  name: string;
  category: string;
  finishHex: string;
  secondaryHex: string;
  grainNote: string;
  origin: string;
  thickness: string;
  resistance: {
    scratch: string;
    heat: string;
    moisture: string;
  };
  careNote: string;
  image: string;
  mobileAspect?: MobileAspectRatio;
  alt: string;
}

export interface KitchenServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface KitchenStylePlate {
  id: string;
  code: string;
  title: string;
  layoutUsed: KitchenLayoutType;
  systemName: string;
  footprint: string;
  carcassSpec: string;
  hardwareSpec: string;
  palette: string[];
  description: string;
  image: string;
  alt: string;
}

export interface TradeDownloadItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  format: string;
  size: string;
  updated: string;
  summaryNotes: string[];
}

const REPLACED_KITCHEN_ASSETS = new Set([
  "island-kitchen-07",
  "island-kitchen-09",
  "island-kitchen-10",
]);

const makeGallery = (folder: string, count = 10): string[] =>
  Array.from({ length: count }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    const stem = `${folder}-kitchen-${num}`;
    const suffix = REPLACED_KITCHEN_ASSETS.has(stem) ? "-v2" : "";
    return `/images/modular-kitchens/${folder}/${stem}${suffix}.webp`;
  });

export const KITCHEN_NAV_LINKS: KitchenNavLink[] = [
  { label: "Collections", href: "#collections" },
  { label: "Materials", href: "#materials" },
  { label: "Services", href: "#services" },
  { label: "Guides", href: "#downloads" },
];

export const KITCHEN_HERO = {
  eyebrow: "KBP MODULAR FURNITURE",
  code: "EST. 1974 · AHMEDABAD",
  headlineLine1: "Precision-built",
  headlineLine2: "modular furniture.",
  subcopy:
    "Factory-made modular furniture and kitchens, engineered stone countertops, and smooth soft-close hardware built to millimetre accuracy for modern spaces.",
  ctaLabel: "Explore kitchen layouts",
  ctaHref: "#collections" as const,
  image: "/images/modular-kitchens/island/island-kitchen-01.webp",
  alt: "Modular island kitchen with 45° angled stone edges, tall smoked-oak cabinets, and warm concealed LED lighting.",
};

export const PHILOSOPHY_INTRO = {
  kicker: "01 · HOW WE BUILD",
  heading: "Built for everyday cooking. Made in our manufacturing unit.",
  body: "Backed by over five decades of woodworking in Ahmedabad, we manufacture modular furniture and kitchens focused on practical storage, clean alignment, easy maintenance, and long-lasting materials.",
};

export const PHILOSOPHY_TABS: PhilosophyTab[] = [
  {
    id: "pure",
    code: "PH-01 / PURE",
    label: "Pure",
    headline: "Handleless cabinets with clean shadow gaps.",
    summary:
      "Smooth wood-veneer and matte-lacquer fronts open using built-in recessed channels, giving the kitchen a calm, clutter-free look.",
    traits: [
      "Integrated 45° angled finger-grip profiles",
      "Continuous vertical grain matching across tall pantry units",
      "Concealed pocket doors for appliances and coffee stations",
    ],
    moduleGrid: "150 mm / 300 mm / 600 mm",
    worktopProfile: "12 mm sintered stone",
    revealGap: "3.0 mm shadow gap",
    image: "/images/modular-kitchens/l-shape/l-shape-kitchen-01.webp",
    alt: "Minimalist handleless warm white oak lower drawers with matte-stone upper cabinets and built-in ovens.",
  },
  {
    id: "urban",
    code: "PH-02 / URBAN",
    label: "Urban",
    headline: "Practical layouts built for city apartments.",
    summary:
      "Made for modern apartments and penthouses, balancing daily prep, heavy Indian cooking, and tall appliance cabinets within compact dimensions.",
    traits: [
      "Two-tone warm timber framed by matte satin lacquer",
      "Concealed chimney hoods and under-cabinet LED task lighting",
      "Full-extension deep pan drawers rated for heavy cookware",
    ],
    moduleGrid: "450 mm / 600 mm / 900 mm",
    worktopProfile: "20 mm honed quartzite",
    revealGap: "2.5 mm mitred edge",
    image: "/images/modular-kitchens/parallel/parallel-kitchen-01.webp",
    alt: "Sunlit two-tone parallel galley kitchen in American walnut and satin alabaster lacquer.",
  },
  {
    id: "monolith",
    code: "PH-03 / MONOLITH",
    label: "Monolith",
    headline: "Bold stone islands anchored cleanly to the floor.",
    summary:
      "45° angled stone islands pair with floor-to-ceiling smoked oak tall units to create a strong, durable centrepiece.",
    traits: [
      "Book-matched 45° mitred (angled) stone island edges",
      "Extended island seating with warm concealed LED strip lighting",
      "Floor-to-ceiling pocket pantry and appliance cabinets",
    ],
    moduleGrid: "600 mm / 900 mm / 1200 mm",
    worktopProfile: "60 mm mitred stone block",
    revealGap: "Flush floor base",
    image: "/images/modular-kitchens/island/island-kitchen-02.webp",
    alt: "Island kitchen block with honed stone grain and warm recessed ambient lighting.",
  },
  {
    id: "classic",
    code: "PH-04 / CLASSIC",
    label: "Classic",
    headline: "Slim framed cabinet doors with modern hardware.",
    summary:
      "Fine shaker-style frames in matte lacquer or solid oak, paired with heavy-duty soft-close drawers and honed marble backsplashes.",
    traits: [
      "Slim shaker-framed cabinet doors",
      "Brushed solid brass handles with Calacatta marble veining",
      "Custom spice, cutlery, and plate organisers in solid oak",
    ],
    moduleGrid: "300 mm / 600 mm / 750 mm",
    worktopProfile: "30 mm honed marble",
    revealGap: "4.0 mm framed gap",
    image: "/images/modular-kitchens/u-shape/u-shape-kitchen-01.webp",
    alt: "Matte forest green shaker U-shape kitchen paired with Calacatta marble and brass handles.",
  },
];

export const KITCHEN_COLLECTIONS: KitchenSystem[] = [
  {
    id: "kbp-m01-isola",
    code: "KBP-M01 · ISOLA",
    name: "Isola Monolith",
    category: "Island",
    tagline: "Freestanding stone island and smoked oak tall cabinets",
    summary:
      "We manufacture freestanding prep and seating islands backed by full-height smoked oak or matte lacquer tall appliance units.",
    footprint: "Min. 5.2 m × 4.0 m",
    counterHeight: "900 mm (±15 mm base adjustment)",
    carcassSpec: "18 mm BWR (Boiling Water Resistant) marine ply · moisture-sealed PUR edges",
    hardwareSpec: "Blum Legrabox Free / Häfele Loox5 linear LED lighting",
    ergonomics: [
      {
        label: "110 cm walkway clearance",
        detail: "Enough room for simultaneous cooking prep and seating around the island.",
      },
      {
        label: "Extended seating counter",
        detail: "Thick 45° mitred (angled) stone waterfall edge flows cleanly into bar seating.",
      },
      {
        label: "Concealed LED task lighting",
        detail: "Recessed warm 2700K LED light washes the stone backsplash without glare.",
      },
    ],
    recommendedFinishes: [
      "Sintered Stone / Laminam",
      "Smoked Oak Veneer",
      "Fenix Matte",
    ],
    image: "/images/modular-kitchens/island/island-kitchen-01.webp",
    alt: "Isola Monolith freestanding island kitchen in dark timber and honed limestone.",
    gallery: makeGallery("island"),
  },
  {
    id: "kbp-m02-lshape",
    code: "KBP-M02 · ANGOLO",
    name: "Angolo L-Shape",
    category: "L-Shape",
    tagline: "Handleless 90° layout with pull-out corner storage",
    summary:
      "We build L-shaped kitchens that make full use of corner cabinets and natural light, combining tall oven towers, timber drawers, and stone backsplashes.",
    footprint: "Min. 3.6 m × 3.0 m",
    counterHeight: "890 mm",
    carcassSpec: "18 mm calibrated plywood core · sealed silicone joints",
    hardwareSpec: "Kesseböhmer LeMans II · Blum TANDEMBOX Antaro",
    ergonomics: [
      {
        label: "Full corner access",
        detail: "Swing-out LeMans trays pull fully clear of the cabinet so pots at the back are easy to reach.",
      },
      {
        label: "Daylit sink zone",
        detail: "Washing area positioned under the window for natural daytime light.",
      },
      {
        label: "Built-in finger grips",
        detail: "Angled timber channels keep cabinet fronts flush and easy to open.",
      },
    ],
    recommendedFinishes: [
      "Matte Lacquer",
      "Smoked Oak Veneer",
      "Sintered Stone / Laminam",
    ],
    image: "/images/modular-kitchens/l-shape/l-shape-kitchen-01.webp",
    alt: "Angolo L-Shape handleless white oak lower drawers and floor-to-ceiling tall oven cabinet.",
    gallery: makeGallery("l-shape"),
  },
  {
    id: "kbp-m03-parallel",
    code: "KBP-M03 · GALLERIA",
    name: "Galleria Parallel",
    category: "Parallel",
    tagline: "Efficient two-wall layout separating cooking and washing",
    summary:
      "We build opposing parallel counters that keep heavy hob cooking separate from the sink, dishwasher, and pantry storage.",
    footprint: "Min. 4.0 m × 2.8 m (1.2 m walkway)",
    counterHeight: "900 mm prep / 860 mm hob",
    carcassSpec: "BWR (Boiling Water Resistant) marine ply under-sink · aluminium wet base",
    hardwareSpec: "Häfele Matrix S70 · Heavy-duty tall pantry pull-outs (120 kg)",
    ergonomics: [
      {
        label: "Separate cooking and wet zones",
        detail: "Keeps open flame and steam away from main walkway and washing areas.",
      },
      {
        label: "Double-height wall cabinets",
        detail: "Uses vertical height up to the ceiling for extra storage in city apartments.",
      },
      {
        label: "Ventilated appliance niches",
        detail: "Custom-sized pockets house built-in microwaves, ovens, and refrigerators safely.",
      },
    ],
    recommendedFinishes: [
      "Matte Lacquer",
      "Smoked Oak Veneer",
      "Aluminium / Fluted Glass",
    ],
    image: "/images/modular-kitchens/parallel/parallel-kitchen-01.webp",
    alt: "Galleria Parallel two-wall kitchen combining walnut framing with matte alabaster fronts.",
    gallery: makeGallery("parallel"),
  },
  {
    id: "kbp-m04-ushape",
    code: "KBP-M04 · CORTE",
    name: "Corte U-Shape",
    category: "U-Shape",
    tagline: "Three-wall layout with an easy-to-reach work triangle",
    summary:
      "We build three-wall U-shaped kitchens offering generous continuous counter space, corner pull-out units, and tall flanking pantry cabinets.",
    footprint: "Min. 3.8 m × 3.4 m",
    counterHeight: "890 mm",
    carcassSpec: "18 mm HDHMR (High-Density High-Moisture Resistant) / marine ply core · sealed back panel",
    hardwareSpec: "Blum ORGA-LINE inner dividers · Concealed corner units",
    ergonomics: [
      {
        label: "Compact 2 m work reach",
        detail: "Refrigerator, central window sink, and hob sit within a comfortable step.",
      },
      {
        label: "Deep corner counters",
        detail: "Corner bench space holds coffee machines and mixers clear of main prep areas.",
      },
      {
        label: "70 kg soft-close drawers",
        detail: "Heavy-duty runners close smoothly even when fully loaded with utensils and pans.",
      },
    ],
    recommendedFinishes: [
      "Matte Lacquer",
      "Sintered Stone / Laminam",
      "Aluminium / Fluted Glass",
    ],
    image: "/images/modular-kitchens/u-shape/u-shape-kitchen-01.webp",
    alt: "Corte U-Shape symmetrical modular kitchen with central window sink and marble backsplash.",
    gallery: makeGallery("u-shape"),
  },
  {
    id: "kbp-m05-gshape",
    code: "KBP-M05 · PENINSOLA",
    name: "Penisola G-Shape",
    category: "G-Shape",
    tagline: "U-shape storage extended with a breakfast counter",
    summary:
      "We build G-shaped peninsula kitchens combining three-wall storage with an open breakfast counter for casual dining and serving.",
    footprint: "Min. 4.2 m × 3.8 m",
    counterHeight: "900 mm",
    carcassSpec: "18 mm birch / marine ply · 45° mitred waterfall peninsula",
    hardwareSpec: "Blum Legrabox · Concealed pop-up power socket on peninsula",
    ergonomics: [
      {
        label: "Built-in breakfast counter",
        detail: "Fits bar stools on the outer side and deep pot drawers inside the kitchen.",
      },
      {
        label: "Open-plan separation",
        detail: "Defines the kitchen area in open living spaces without blocking natural light.",
      },
      {
        label: "Room for two cooks",
        detail: "Extra counter length supports a second prep area or serving space.",
      },
    ],
    recommendedFinishes: [
      "Smoked Oak Veneer",
      "Matte Lacquer",
      "Sintered Stone / Laminam",
    ],
    image: "/images/modular-kitchens/g-shape/g-shape-kitchen-01.webp",
    alt: "Penisola G-Shape white oak and warm chalk cabinetry with extended breakfast bar.",
    gallery: makeGallery("g-shape"),
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: "matte-lacquer",
    code: "MAT-01 · LACQUER",
    name: "Matte Lacquer",
    category: "Polyurethane (PU) lacquer finish",
    finishHex: "#D8D4CC",
    secondaryHex: "#B5AFA4",
    grainNote: "Smooth low-sheen (5-gloss) matte mineral finish",
    origin: "In-house dust-free paint booth · Shilaj unit",
    thickness: "22 mm multi-coat",
    resistance: {
      scratch: "4H pencil hardness",
      heat: "Up to 140 °C",
      moisture: "100% sealed edges",
    },
    careNote:
      "Wipe daily with a damp microfibre cloth and mild cleaner. Avoid abrasive scrubbers.",
    image: "/images/modular-kitchens/l-shape/l-shape-kitchen-02.webp",
    alt: "Matte warm alabaster lacquer cabinets paired with clean handleless joinery.",
  },
  {
    id: "smoked-oak",
    code: "MAT-02 · VENEER",
    name: "Smoked Oak Veneer",
    category: "Natural quarter-sawn timber veneer",
    finishHex: "#6A503B",
    secondaryHex: "#443224",
    grainNote: "Matched straight and cathedral wood grain",
    origin: "European white oak · vacuum-pressed",
    thickness: "19.5 mm flat matte",
    resistance: {
      scratch: "PU acrylic matte seal",
      heat: "Up to 120 °C",
      moisture: "Moisture-sealed PUR edges",
    },
    careNote:
      "Wipe along the wood grain with a dry or lightly damp cotton cloth; keep direct steam vented.",
    image: "/images/modular-kitchens/island/island-kitchen-03.webp",
    alt: "Smoked oak tall cabinets framing a modular kitchen wall.",
  },
  {
    id: "sintered-stone",
    code: "MAT-03 · STONE",
    name: "Sintered Stone / Laminam",
    category: "Heat- and stain-resistant engineered porcelain slab",
    finishHex: "#32312F",
    secondaryHex: "#575551",
    grainNote: "Deep mineral Basalto and honed travertine textures",
    origin: "Italian ceramic compaction · 1220 °C kiln",
    thickness: "12 mm / 20 mm mitred",
    resistance: {
      scratch: "Mohs 7+ (highly scratch-resistant)",
      heat: "Thermal shock proof (900 °C)",
      moisture: "0.02% water absorption (non-porous)",
    },
    careNote:
      "Resists oil, turmeric, coffee, and citrus stains. Safe for direct everyday food prep.",
    image: "/images/modular-kitchens/island/island-kitchen-05.webp",
    alt: "Sintered stone countertops with 45° angled waterfall edges.",
  },
  {
    id: "fenix-matte",
    code: "MAT-04 · FENIX",
    name: "Fenix Matte",
    category: "Low-glare anti-fingerprint matte surface",
    finishHex: "#24272B",
    secondaryHex: "#15171A",
    grainNote: "Soft-touch anti-reflective matte slate and forest tones",
    origin: "Arpa Industriale · electron-beam cured",
    thickness: "19 mm sealed edgeband",
    resistance: {
      scratch: "Heat-repairable light surface marks",
      heat: "Dry heat up to 180 °C",
      moisture: "Anti-fingerprint & water-resistant",
    },
    careNote:
      "Use a melamine sponge for light scuffs; a warm damp cloth restores the matte finish.",
    image: "/images/modular-kitchens/u-shape/u-shape-kitchen-03.webp",
    alt: "Low-glare supermatte kitchen cabinets paired with vein-cut stone backsplash.",
  },
  {
    id: "fluted-aluminum",
    code: "MAT-05 · METAL & GLASS",
    name: "Aluminium / Fluted Glass",
    category: "Anodised metal cabinet frames",
    finishHex: "#8A7E72",
    secondaryHex: "#4E4841",
    grainNote: "Brushed champagne bronze frames with 5 mm fluted tempered glass",
    origin: "CNC extruded aluminium · tempered glass",
    thickness: "20 mm slim frame",
    resistance: {
      scratch: "20-micron hard anodised coat",
      heat: "Non-combustible",
      moisture: "Rust- and corrosion-resistant",
    },
    careNote:
      "Clean tempered glass with ammonia-free glass spray; wipe brushed metal frames dry.",
    image: "/images/modular-kitchens/parallel/parallel-kitchen-04.webp",
    alt: "Anodised aluminium cabinet frames paired with warm interior shelf lighting.",
  },
];

export const KITCHEN_SERVICES: KitchenServiceItem[] = [
  {
    id: "spatial-planning",
    code: "SRV-01 · SITE CHECK",
    title: "Site measurements & MEP coordination",
    summary:
      "On-site measurement checks against approved drawings, appliance space verification, and MEP (Mechanical, Electrical and Plumbing) and gas point coordination.",
    deliverable: "Site check & MEP coordination",
  },
  {
    id: "carcass-engineering",
    code: "SRV-02 · MANUFACTURING",
    title: "CNC cabinet body & waterproof sink base",
    summary:
      "Calibrated 18 mm BWR (Boiling Water Resistant) marine ply and HDHMR (High-Density High-Moisture Resistant) cabinet bodies cut on CNC saws with moisture-sealed PUR edges and anodised aluminium under-sink bases.",
    deliverable: "Shilaj unit & upcoming Santej facility",
  },
  {
    id: "shutter-finishing",
    code: "SRV-03 · FINISHES",
    title: "In-house lacquer, veneer & Fenix finishes",
    summary:
      "Book-matched European oak veneers, multi-coat 5-gloss PU lacquer applied in dust-free booths, Fenix NTM supermatte shutters, and slim aluminium glass doors.",
    deliverable: "24+ surface finishes",
  },
  {
    id: "german-mechanics",
    code: "SRV-04 · HARDWARE",
    title: "Storage and premium hardware.",
    summary:
      "Blum Legrabox drawers, REVEGO pocket doors, Kesseböhmer corner units, heavy-duty 120 kg tall pantry pull-outs, and solid wood cutlery organisers.",
    deliverable: "Blum · Häfele · Kesseböhmer",
  },
  {
    id: "stone-countertops",
    code: "SRV-05 · COUNTERTOPS",
    title: "Sintered stone & built-in countertops",
    summary:
      "CNC waterjet cut-outs for flush hobs, undermount sinks, 45° mitred (angled) waterfall edges, and extended breakfast counters.",
    deliverable: "12 mm – 60 mm edge profiles",
  },
  {
    id: "site-installation",
    code: "SRV-06 · INSTALLATION",
    title: "Clean installation & final handover",
    summary:
      "Factory-made cabinets installed on site by our technicians with levelled bases, aligned shutters, hardware testing, and final quality checks.",
    deliverable: "One team to final handover",
  },
];

export const ALL_KITCHEN_PLATES: KitchenStylePlate[] =
  KITCHEN_COLLECTIONS.flatMap((system) => {
    const shortMap: Record<KitchenLayoutType, string> = {
      Island: "ISL",
      "L-Shape": "LSH",
      Parallel: "PAR",
      "U-Shape": "USH",
      "G-Shape": "GSH",
    };
    const prefix = shortMap[system.category];

    return system.gallery.map((imgSrc, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      return {
        id: `${system.id}-style-${num}`,
        code: `${prefix}-${num} / ${system.category.toUpperCase()}`,
        title: `${system.category} Kitchen · Style ${num}`,
        layoutUsed: system.category,
        systemName: system.name,
        footprint: system.footprint,
        carcassSpec: system.carcassSpec,
        hardwareSpec: system.hardwareSpec,
        palette: system.recommendedFinishes,
        description: system.summary,
        image: imgSrc,
        alt: `${system.name} — ${system.category} modular kitchen configuration ${num}`,
      };
    });
  });

export const TRADE_DOWNLOADS: TradeDownloadItem[] = [
  {
    id: "catalog-2026",
    code: "DOC-01 / CAT",
    title: "2026 Modular Furniture Guide",
    subtitle: "Overview of Island, L-Shape, Parallel, U-Shape, and G-Shape kitchen layouts",
    format: "By email",
    size: "",
    updated: "Rev. 04 · 2026",
    summaryNotes: [
      "Factory specifications for all 5 modular layout options",
      "Hardware, lighting, and concealed pocket-door options",
      "Veneer, lacquer, Fenix, and sintered stone finish index",
    ],
  },
  {
    id: "material-care-guide",
    code: "DOC-02 / CARE",
    title: "Material Care Guide",
    subtitle: "Daily care guidelines for sintered stone, Fenix NTM, veneers, and lacquer",
    format: "By email",
    size: "",
    updated: "Rev. 02 · 2026",
    summaryNotes: [
      "Approved mild cleaners and stain removal guide",
      "Light scuff care guide for Fenix Matte surfaces",
      "Humidity care for brass and anodised hardware",
    ],
  },
  {
    id: "cad-spec-pack",
    code: "DOC-03 / SPEC",
    title: "Technical Spec Sheet & Pre-Install Guide",
    subtitle: "MEP (Mechanical, Electrical and Plumbing) points, plumbing centres & cabinet dimensions",
    format: "By email",
    size: "",
    updated: "Rev. 05 · 2026",
    summaryNotes: [
      "Electrical load, appliance space, and ducting notes",
      "Standard 150 mm – 1200 mm base, wall, and tall cabinet dimensions",
      "Floor level, wall flatness, and pre-installation site checklist",
    ],
  },
];

export const CONSULTATION_INFO = {
  kicker: "06 · KITCHEN ENQUIRY",
  heading: "Discuss modular furniture for your floor plan.",
  subcopy:
    "Visit the KBP Modular Furniture Studio in Ahmedabad or share your approved layout to discuss scope, materials, and manufacturing.",
  showroomName: "KBP Modular Furniture Studio",
  address:
    "Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd, Thaltej, Ahmedabad — 380058",
  projectTypes: [
    "New home / villa",
    "Apartment renovation",
    "Architect / trade enquiry",
  ],
  layoutPreferences: [
    "Island",
    "L-Shape",
    "Parallel",
    "U-Shape",
    "G-Shape",
  ] as KitchenLayoutType[],
};
