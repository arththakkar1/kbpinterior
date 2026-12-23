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
  { label: "Downloads", href: "#downloads" },
];

export const KITCHEN_HERO = {
  eyebrow: "KBP MODULAR KITCHENS · ARCHITECTURAL DIVISION",
  code: "SYS / 2026 — EST. 1971",
  headlineLine1: "Monolithic precision",
  headlineLine2: "for culinary architecture.",
  subcopy:
    "Factory-engineered modular kitchens, sintered stone volumes, and silent hardware calibrated to the millimeter for modern residences.",
  ctaLabel: "Explore Collections",
  ctaHref: "#collections" as const,
  image: "/images/modular-kitchens/island/island-kitchen-01.webp",
  alt: "Monolithic mitered stone island kitchen backed by tall smoked-oak cabinetry and linear warm cove lighting.",
};

export const PHILOSOPHY_INTRO = {
  kicker: "01 · DESIGN PHILOSOPHY",
  heading: "Built like architecture. Calibrated for daily ritual.",
  body: "Rooted in five decades of bespoke woodworking in Ahmedabad and the disciplined geometry of European kitchen systems, we fabricate every modular kitchen to eliminate visual clutter in favor of shadow gaps, continuous grain, and effortless ergonomics.",
};

export const PHILOSOPHY_TABS: PhilosophyTab[] = [
  {
    id: "pure",
    code: "PH-01 / PURE",
    label: "Pure",
    headline: "Zero-handle planes with architectural shadow reveals.",
    summary:
      "Unbroken vertical veneers and micro-beveled lacquer doors glide along concealed integrated profiles, dissolving cabinetry into the room envelope.",
    traits: [
      "Integrated 45° chamfered finger-grip profiles",
      "Continuous vertical grain matching across tall pantries",
      "Concealed pocket doors for appliances & coffee stations",
    ],
    moduleGrid: "150 mm / 300 mm / 600 mm",
    worktopProfile: "12 mm Sintered Stone",
    revealGap: "3.0 mm Precision Shadow",
    image: "/images/modular-kitchens/l-shape/l-shape-kitchen-01.webp",
    alt: "Minimalist handleless warm white oak lower drawers with stone-matte upper towers and integrated built-in ovens.",
  },
  {
    id: "urban",
    code: "PH-02 / URBAN",
    label: "Urban",
    headline: "High-efficiency modularity engineered for city residences.",
    summary:
      "Crafted for modern apartments and penthouses where dry prep, heavy cooking, and tall appliance banks work effortlessly within crisp proportions.",
    traits: [
      "Two-tone warm timber framed by matte satin lacquer",
      "Concealed chimney hoods and under-cabinet LED washing",
      "Full-extension deep pan drawers rated for heavy cookware",
    ],
    moduleGrid: "450 mm / 600 mm / 900 mm",
    worktopProfile: "20 mm Honed Quartzite",
    revealGap: "2.5 mm Mitered Edge",
    image: "/images/modular-kitchens/parallel/parallel-kitchen-01.webp",
    alt: "Sunlit two-tone parallel galley kitchen in American walnut and satin alabaster lacquer.",
  },
  {
    id: "monolith",
    code: "PH-03 / MONOLITH",
    label: "Monolith",
    headline: "Sculptural stone blocks anchored directly to the floor.",
    summary:
      "Miter-folded stone islands meet floor-to-ceiling smoked oak columns, treating the culinary centerpiece as a permanent architectural sculpture.",
    traits: [
      "Book-matched 45° mitered stone apron facades",
      "Cantilevered island seating with warm concealed cove LEDs",
      "Floor-to-ceiling pocket pantry and appliance framing",
    ],
    moduleGrid: "600 mm / 900 mm / 1200 mm",
    worktopProfile: "60 mm Miter-Built Block",
    revealGap: "Zero-Plinth Floor Anchor",
    image: "/images/modular-kitchens/island/island-kitchen-02.webp",
    alt: "Monolithic island block with architectural stone grain and recessed ambient backlighting.",
  },
  {
    id: "classic",
    code: "PH-04 / CLASSIC",
    label: "Classic",
    headline: "Tactile framed profiles with modern German mechanics.",
    summary:
      "Slender shaker stiles in dead-flat satin lacquer or solid oak paired with heavy-duty damped runners and honed marble splashbacks.",
    traits: [
      "Slim architectural shaker frame proportions",
      "Brushed solid brass hardware with Calacatta stone veining",
      "Custom spice, cutlery & plate pegged solid-oak inserts",
    ],
    moduleGrid: "300 mm / 600 mm / 750 mm",
    worktopProfile: "30 mm Honed Marble",
    revealGap: "4.0 mm Framed Reveal",
    image: "/images/modular-kitchens/u-shape/u-shape-kitchen-01.webp",
    alt: "Matte botanical forest green shaker U-shape kitchen paired with Calacatta marble and brass pulls.",
  },
];

export const KITCHEN_COLLECTIONS: KitchenSystem[] = [
  {
    id: "kbp-m01-isola",
    code: "KBP-M01 · ISOLA",
    name: "Isola Monolith",
    category: "Island",
    tagline: "Freestanding mitered stone & smoked oak culinary centerpiece",
    summary:
      "We fabricate freestanding preparation and seating islands backed by full-height smoked oak or matte lacquer tall appliance columns.",
    footprint: "Min. 5.2 m × 4.0 m",
    counterHeight: "900 mm (±15 mm Plinth Adj.)",
    carcassSpec: "18 mm BWR Marine Ply · Low-Emission PUR Edgeband",
    hardwareSpec: "Blum Legrabox Free / Häfele Loox5 Linear Lighting",
    ergonomics: [
      {
        label: "110 cm Perimeter Aisle",
        detail: "Clear circulation allowing simultaneous cooking prep and social island seating.",
      },
      {
        label: "Cantilevered Dining Deck",
        detail: "Thick mitered stone waterfall edge flows effortlessly into flush counter seating.",
      },
      {
        label: "Concealed Lighting Coves",
        detail: "Recessed warm 2700K LED wash illuminates natural stone splashback without glare.",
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
    tagline: "Zero-handle 90° layout with synchronized corner storage",
    summary:
      "We build L-shaped kitchens that maximize corner utility and window light, uniting tall built-in oven towers, timber drawers, and stone splashbacks.",
    footprint: "Min. 3.6 m × 3.0 m",
    counterHeight: "890 mm",
    carcassSpec: "18 mm Calibrated Timber Core · Seamless Silicone Joints",
    hardwareSpec: "Kesseböhmer LeMans II · Blum TANDEMBOX Antaro",
    ergonomics: [
      {
        label: "100% Corner Recovery",
        detail: "Swinging LeMans trays glide clear of adjacent frames for full-depth pot visibility.",
      },
      {
        label: "Natural Daylight Sink",
        detail: "Wet zone aligns directly beneath perimeter glazing to reduce daytime task load.",
      },
      {
        label: "Integrated Finger Pulls",
        detail: "Beveled timber rails keep front planes completely flush and snag-free.",
      },
    ],
    recommendedFinishes: [
      "Matte Lacquer",
      "Smoked Oak Veneer",
      "Sintered Stone / Laminam",
    ],
    image: "/images/modular-kitchens/l-shape/l-shape-kitchen-01.webp",
    alt: "Angolo L-Shape handleless white oak lower drawers and floor-to-ceiling tall oven housing.",
    gallery: makeGallery("l-shape"),
  },
  {
    id: "kbp-m03-parallel",
    code: "KBP-M03 · GALLERIA",
    name: "Galleria Parallel",
    category: "Parallel",
    tagline: "High-efficiency dual-elevation culinary galley",
    summary:
      "We engineer opposing parallel runs that separate heavy wok/hob cooking from wet washing, dishwashing, and chilled pantry storage.",
    footprint: "Min. 4.0 m × 2.8 m (1.2 m Aisle)",
    counterHeight: "900 mm Prep / 860 mm Hob",
    carcassSpec: "Marine-Grade BWR Under-Sink · Aluminum Wet Base",
    hardwareSpec: "Häfele Matrix S70 · Heavy-Duty Pantry Pull-Outs (120 kg)",
    ergonomics: [
      {
        label: "Dedicated Wet & Hot Runs",
        detail: "Keeps open flame and steam zones completely clear of circulation paths.",
      },
      {
        label: "Double-Stacked Overheads",
        detail: "Maximizes vertical loft storage up to ceiling soffit in urban apartments.",
      },
      {
        label: "Full-Depth Appliance Niches",
        detail: "Custom-vented pockets house built-in microwave, OTG, and side-by-side cooling.",
      },
    ],
    recommendedFinishes: [
      "Matte Lacquer",
      "Smoked Oak Veneer",
      "Aluminum / Fluted Glass",
    ],
    image: "/images/modular-kitchens/parallel/parallel-kitchen-01.webp",
    alt: "Galleria Parallel dual-elevation kitchen combining rich walnut framing with alabaster fronts.",
    gallery: makeGallery("parallel"),
  },
  {
    id: "kbp-m04-ushape",
    code: "KBP-M04 · CORTE",
    name: "Corte U-Shape",
    category: "U-Shape",
    tagline: "Wraparound three-wall geometry with unobstructed work triangle",
    summary:
      "We craft three-wall wraparound configurations offering continuous countertop expanse, synchronized corner carousels, and tall flanking pantries.",
    footprint: "Min. 3.8 m × 3.4 m",
    counterHeight: "890 mm",
    carcassSpec: "18 mm HDHMR / Marine Ply Core · Zero-Gap Rebated Back",
    hardwareSpec: "Blum ORGA-LINE Inner Dividers · Concealed Corner Units",
    ergonomics: [
      {
        label: "Under-2m Tri-Zone Reach",
        detail: "Single pivot links refrigeration, central window sink, and induction hob.",
      },
      {
        label: "Expansive Corner Counters",
        detail: "Deep U-corners hold espresso bars and stand mixers neatly off main prep lanes.",
      },
      {
        label: "Weighted Soft-Close Runners",
        detail: "70 kg dynamic load slides ensure smooth closure even on packed spice & pan banks.",
      },
    ],
    recommendedFinishes: [
      "Matte Lacquer",
      "Sintered Stone / Laminam",
      "Aluminum / Fluted Glass",
    ],
    image: "/images/modular-kitchens/u-shape/u-shape-kitchen-01.webp",
    alt: "Corte U-Shape symmetrical architectural kitchen with central window sink and marble splashback.",
    gallery: makeGallery("u-shape"),
  },
  {
    id: "kbp-m05-gshape",
    code: "KBP-M05 · PENINSOLA",
    name: "Penisola G-Shape",
    category: "G-Shape",
    tagline: "U-shape wrap extended by a social breakfast peninsula",
    summary:
      "We fabricate G-shaped peninsula kitchens combining three-wall storage capacity with an outward dining counter for casual entertaining.",
    footprint: "Min. 4.2 m × 3.8 m",
    counterHeight: "900 mm",
    carcassSpec: "18 mm Birch / Marine Ply · Mitred Waterfall Peninsula",
    hardwareSpec: "Blum Legrabox · Concealed Pop-Up Power Dock on Peninsula",
    ergonomics: [
      {
        label: "4th-Leg Dining Peninsula",
        detail: "Supports bar stools on the outer face and deep pot drawers inside the work zone.",
      },
      {
        label: "Natural Traffic Boundary",
        detail: "Defines the kitchen zone within open floor plans without shutting off light.",
      },
      {
        label: "Multi-Cook Readiness",
        detail: "Peninsula prep deck comfortably hosts second prep stations or buffet plating.",
      },
    ],
    recommendedFinishes: [
      "Smoked Oak Veneer",
      "Matte Lacquer",
      "Sintered Stone / Laminam",
    ],
    image: "/images/modular-kitchens/g-shape/g-shape-kitchen-01.webp",
    alt: "Penisola G-Shape white oak and warm chalk cabinetry with cantilevered breakfast bar.",
    gallery: makeGallery("g-shape"),
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: "matte-lacquer",
    code: "MAT-01 · LACQUER",
    name: "Matte Lacquer",
    category: "Polyurethane Architecture",
    finishHex: "#D8D4CC",
    secondaryHex: "#B5AFA4",
    grainNote: "Velvet 5-gloss micro-textured mineral finish",
    origin: "In-House Dust-Free Booth · Shilaj Unit",
    thickness: "22 mm Multi-Coat",
    resistance: {
      scratch: "4H Pencil Hardness",
      heat: "Up to 140 °C",
      moisture: "100% Sealed Edge",
    },
    careNote:
      "Wipe daily with damp microfiber cloth and neutral pH cleaner. Avoid abrasive pads.",
    image: "/images/modular-kitchens/l-shape/l-shape-kitchen-02.webp",
    alt: "Matte warm alabaster lacquer surfaces paired with clean handleless joinery.",
  },
  {
    id: "smoked-oak",
    code: "MAT-02 · VENEER",
    name: "Smoked Oak Veneer",
    category: "Quarter-Sawn Natural Timber",
    finishHex: "#6A503B",
    secondaryHex: "#443224",
    grainNote: "Book-matched architectural cathedral & straight grain",
    origin: "European White Oak · Vacuum-Pressed",
    thickness: "19.5 mm Dead-Flat Matt",
    resistance: {
      scratch: "PU Acrylic Open-Pore Seal",
      heat: "Up to 120 °C",
      moisture: "PUR Edge-Sealed Core",
    },
    careNote:
      "Clean along grain direction with dry or lightly misted cotton cloth; keep direct steam vented.",
    image: "/images/modular-kitchens/island/island-kitchen-03.webp",
    alt: "Quarter-sawn smoked oak tall columns framing an architectural kitchen elevation.",
  },
  {
    id: "sintered-stone",
    code: "MAT-03 · STONE",
    name: "Sintered Stone / Laminam",
    category: "Architectural Porcelain Slab",
    finishHex: "#32312F",
    secondaryHex: "#575551",
    grainNote: "Deep mineral Basalto & honed travertine profiles",
    origin: "Italian Ceramic Compaction · 1220 °C Kiln",
    thickness: "12 mm / 20 mm Miter",
    resistance: {
      scratch: "Mohs 7+ Knife-Proof",
      heat: "Thermal Shock Proof (900 °C)",
      moisture: "0.02% Zero Porosity",
    },
    careNote:
      "Impervious to oils, turmeric, espresso, and citrus. Cut directly on surface if desired.",
    image: "/images/modular-kitchens/island/island-kitchen-05.webp",
    alt: "Monolithic sintered stone worktop slabs with 45-degree mitered waterfall edges.",
  },
  {
    id: "fenix-matte",
    code: "MAT-04 · FENIX",
    name: "Fenix Matte",
    category: "Nano-Tech Supermatte",
    finishHex: "#24272B",
    secondaryHex: "#15171A",
    grainNote: "Soft-touch anti-reflective architectural slate & forest tones",
    origin: "Arpa Industriale · Electron-Beam Cured",
    thickness: "19 mm Laser Edgeband",
    resistance: {
      scratch: "Thermal Micro-Scratch Healing",
      heat: "Dry Heat Up to 180 °C",
      moisture: "Zero Fingerprint / Watertight",
    },
    careNote:
      "Use melamine magic sponge for superficial scuffs; warm damp cloth restores factory matte.",
    image: "/images/modular-kitchens/u-shape/u-shape-kitchen-03.webp",
    alt: "Anti-reflective supermatte cabinetry paired with vein-cut stone backsplashes.",
  },
  {
    id: "fluted-aluminum",
    code: "MAT-05 · METAL & GLASS",
    name: "Aluminum / Fluted Glass",
    category: "Anodized Structural Frames",
    finishHex: "#8A7E72",
    secondaryHex: "#4E4841",
    grainNote: "Brushed Champagne Bronze extrusion with fluted reed glass",
    origin: "Precision CNC Extrusion · Tempered 5 mm",
    thickness: "20 mm Slim Stile",
    resistance: {
      scratch: "20-Micron Hard Anodize",
      heat: "Non-Combustible",
      moisture: "Corrosion Immune",
    },
    careNote:
      "Clean tempered fluted panes with ammonia-free glass mist; buff brushed profiles dry.",
    image: "/images/modular-kitchens/parallel/parallel-kitchen-04.webp",
    alt: "Anodized structural cabinet framing paired with warm interior shelf lighting.",
  },
];

export const KITCHEN_SERVICES: KitchenServiceItem[] = [
  {
    id: "spatial-planning",
    code: "SRV-01 · READINESS",
    title: "Site Measurement & MEP Coordination",
    summary:
      "Laser site measurement, appliance niche verification, and exact electrical, gas, and plumbing rough-in coordination from approved layouts.",
    deliverable: "Site Readiness & Rough-In Verification",
  },
  {
    id: "carcass-engineering",
    code: "SRV-02 · FABRICATION",
    title: "CNC Carcass & Waterproof Wet-Zone Build",
    summary:
      "Calibrated 18 mm BWR marine ply and HDHMR bodies processed on CNC beam saws with PUR moisture-proof edgebanding and anodized aluminum under-sink bases.",
    deliverable: "Shilaj & Gota Factory Production",
  },
  {
    id: "shutter-finishing",
    code: "SRV-03 · SURFACES",
    title: "In-House Lacquer, Veneer & Fenix Finishing",
    summary:
      "Book-matched European oak veneers, 5-gloss multi-coat PU lacquer in dust-free booths, Fenix NTM supermatte panels, and slender aluminum glass shutters.",
    deliverable: "24+ Calibrated Surface Finishes",
  },
  {
    id: "german-mechanics",
    code: "SRV-04 · HARDWARE",
    title: "Hardware & Tall Pantry Mechanics",
    summary:
      "Genuine Blum Legrabox, REVEGO pocket systems, Kesseböhmer corner carousels, heavy-duty 120 kg larder pull-outs, and solid wood cutlery organizers.",
    deliverable: "Blum · Häfele · Kesseböhmer",
  },
  {
    id: "stone-countertops",
    code: "SRV-05 · WORKTOPS",
    title: "Sintered Stone & Integrated Countertops",
    summary:
      "Precision CNC waterjet cut-outs for flush hobs, undermount sinks, 45° mitered waterfall aprons, and cantilevered breakfast seating overhangs.",
    deliverable: "12 mm – 60 mm Miter Profiles",
  },
  {
    id: "site-installation",
    code: "SRV-06 · HANDOVER",
    title: "Clean Installation & Calibration",
    summary:
      "Dry-fitted factory modules assembled on site by in-house technicians with laser-leveled plinths, millimeter door alignment, and full functional testing.",
    deliverable: "Single-Point Turnkey Handover",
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
    title: "2026 Modular Kitchen Guide PDF",
    subtitle: "Complete overview of Island, L-Shape, Parallel, U-Shape, and G-Shape capabilities",
    format: "PDF Brochure",
    size: "18.4 MB",
    updated: "Rev. 04 · 2026",
    summaryNotes: [
      "Architectural specifications for all 5 modular layout typologies",
      "Hardware, lighting & concealed pocket-door integration options",
      "Veneer, lacquer, Fenix, and sintered stone material index",
    ],
  },
  {
    id: "material-care-guide",
    code: "DOC-02 / CARE",
    title: "Material Care Guide",
    subtitle: "Daily maintenance protocols for Sintered Stone, Fenix NTM, Veneers & Lacquer",
    format: "PDF Guide",
    size: "4.2 MB",
    updated: "Rev. 02 · 2026",
    summaryNotes: [
      "Approved pH-neutral cleaners and stain removal chart",
      "Thermal micro-scratch healing guide for Fenix Matte surfaces",
      "Humidity & brass/anodized hardware preservation guidelines",
    ],
  },
  {
    id: "cad-spec-pack",
    code: "DOC-03 / SPEC",
    title: "Technical Spec Sheet & Pre-Install Guide",
    subtitle: "MEP rough-in points, plumbing centers & millimeter carcass sizing",
    format: "PDF Specification",
    size: "31.6 MB",
    updated: "Rev. 05 · 2026",
    summaryNotes: [
      "Electrical load, appliance niche & downdraft ducting schedules",
      "Standard 150 mm – 1200 mm base, wall, and tall cabinet sizing reference",
      "Plinth tolerance, wall flatness & pre-installation site checklist",
    ],
  },
];

export const CONSULTATION_INFO = {
  kicker: "06 · PRIVATE CONSULTATION",
  heading: "Build a modular kitchen tailored to your floor plan.",
  subcopy:
    "Visit the KBP Modular Kitchens Studio in Ahmedabad or share your approved layout and dimensions for a detailed quotation.",
  showroomName: "KBP Modular Kitchens Studio",
  address:
    "Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd, Thaltej, Ahmedabad — 380058",
  hours: "Monday — Saturday · 10:00 AM to 7:00 PM IST",
  // TODO: Replace dummy placeholder with verified business phone number
  phone: "+91 98250 00000",
  // TODO: Migrate to a custom domain email (e.g., info@ or projects@kbpinterior.com)
  email: "kbpinteriorprojects@gmail.com",
  projectTypes: [
    "New Residence / Villa",
    "Apartment Remodel",
    "Architect / Trade Inquiry",
  ],
  layoutPreferences: [
    "Island",
    "L-Shape",
    "Parallel",
    "U-Shape",
    "G-Shape",
  ] as KitchenLayoutType[],
};
