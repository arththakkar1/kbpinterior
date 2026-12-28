import {
  BEFORE_AFTER_PAIRS,
  CLIENTS_HEADER,
  CLIENT_SECTORS,
  DEPARTMENTS,
  FOOTER_LINKS,
  HERO_CONFIG,
  MENU_LINKS,
  PROJECTS_CATALOG,
  SELECTED_PROJECTS,
  TURNKEY_DISCIPLINES,
  type BeforeAfterPair,
  type ClientSector,
  type DepartmentData,
  type FeaturedProject,
  type NavItem,
  type ProjectRecord,
} from "@/lib/site-data";
import {
  CONSULTATION_INFO,
  KITCHEN_COLLECTIONS,
  KITCHEN_HERO,
  KITCHEN_SERVICES,
  MATERIAL_SWATCHES,
  PHILOSOPHY_INTRO,
  PHILOSOPHY_TABS,
  TRADE_DOWNLOADS,
  type KitchenLayoutType,
  type KitchenServiceItem,
  type KitchenSystem,
  type MaterialSwatch,
  type PhilosophyTab,
  type TradeDownloadItem,
} from "@/data/kitchenData";

export interface SongCmsData {
  enabled: boolean;
  src: string;
  title: string;
  artist: string;
  volume: number;
}

export interface HomeStatsCmsData {
  number: string;
  suffix: string;
  label: string;
  image: string;
  imageAlt: string;
}

export interface HomeHeroCmsData {
  srHeading: string;
  line1: string;
  line2: string;
  touchHint: string;
  intro: string;
  ctaLabel: string;
  ctaHref: string;
  caption: string;
  scrollLabel: string;
  enterButtonLabel: string;
  enterSoundOn: string;
  enterSoundOff: string;
  enterSoundTap: string;
  photo: string;
  photoLg: string;
  photo4k: string;
  photoPortrait: string;
  pencilColour: string;
  pencilLines: string;
  pencilColourSm: string;
  pencilLinesSm: string;
  svgDrawing: string;
  alt: string;
}

export interface HomeCopyCmsData {
  departmentsKicker: string;
  selectedProjectsPrefix: string;
  selectedProjectsCta: string;
  selectedProjectsHref: string;
  beforeAfterMark: string;
  beforeAfterHeadline: string;
  beforeAfterSubLeft: string;
  beforeAfterSubRight: string;
  beforeLabel: string;
  afterLabel: string;
}

export interface HomeTransitionCmsData {
  interludeImage: string;
  interludeImageLg: string;
  interludeAlt: string;
  interludeObjectPosition: string;
  interludeHeadline: string;
  interludePrimaryCta: string;
  interludeSecondaryCta: string;
  interludeSecondaryHref: string;
  fromLine: string;
  fromMark: string;
  toLine: string;
  toSub: string;
  toLinkLabel: string;
  toLinkHref: string;
  toMark: string;
}

export interface HomeTurnkeyDisciplineItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export interface HomeTurnkeyCmsData {
  kicker: string;
  heading: string;
  lead: string;
  defaultStatus: string;
  ctaLabel: string;
  disciplines: HomeTurnkeyDisciplineItem[];
}

export interface HomeEnquiryCmsData {
  image: string;
  imageAlt: string;
  headline: string;
  ctaLabel: string;
  caption: string;
}

export interface SiteSwitcherItem {
  shortBrand: string;
  label: string;
  href: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface SiteNavigationCmsData {
  brandText: string;
  logoDark: string;
  logoLight: string;
  footerLogo: string;
  headerCtaLabel: string;
  siteSwitcher: SiteSwitcherItem[];
  menuLinks: NavItem[];
  menuEmail: string;
  modalTitle: string;
  modalCloseLabel: string;
  modalFootText: string;
  footerNavHeading: string;
  footerSectorsHeading: string;
  footerCapabilitiesHeading: string;
  footerOfficeHeading: string;
  footerLinks: NavItem[];
  footerSectorLinks: FooterLinkItem[];
  footerPracticeLinks: FooterLinkItem[];
  footerShareLabel: string;
  footerBackToTopLabel: string;
  footerPortfolioLabel: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  src: string;
  height: number;
}

export interface HomeClientsCmsData {
  header: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  sectors: ClientSector[];
  logos: ClientLogoItem[];
}

export interface LocationLinkItem {
  id: string;
  label: string;
  address: string;
  mapUrl: string;
}

export interface FooterContactCmsData {
  brandKicker: string;
  tagline: string;
  ctaLabel: string;
  studioName: string;
  address: string;
  addressMapUrl?: string;
  workshopsLine: string;
  locations?: LocationLinkItem[];
  phone: string;
  email: string;
  hours: string;
  instagramUrl: string;
  linkedinUrl: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  xUrl?: string;
  pinterestUrl?: string;
  whatsappUrl?: string;
  copyright: string;
}

export interface AboutMetricItem {
  num: string;
  label: string;
}

export interface AboutChapterItem {
  src: string;
  alt: string;
  tab: string;
  kicker: string;
  title: string;
  copy: string;
  stat: string;
  statDesc: string;
}

export interface AboutPillarItem {
  num: string;
  title: string;
  detail: string;
}

export interface AboutSectorCardItem {
  id: string;
  code: string;
  name: string;
  image: string;
  alt: string;
  sector: string;
}

export interface AboutStageItem {
  num: string;
  title: string;
  copy: string;
}

export interface AboutFactorySpecItem {
  key: string;
  val: string;
}

export interface AboutLocationItem {
  title: string;
  copy: string;
}

export interface AboutPageCmsData {
  hero: {
    metaLeft: string;
    phone1: string;
    phone2: string;
    email: string;
    overline: string;
    headlineLine1: string;
    headlineLine2: string;
    summary: string;
    image: string;
    metrics: AboutMetricItem[];
  };
  heritageTag: string;
  chapters: AboutChapterItem[];
  founder: {
    sectionTag: string;
    name: string;
    role: string;
    bio: string;
    quote: string;
    image: string;
    imageAlt: string;
    captionLeft: string;
    captionRight: string;
    pillarsTag: string;
    pillars: AboutPillarItem[];
  };
  sectorsSection: {
    tag: string;
    heading: string;
    ctaLabel: string;
    cards: AboutSectorCardItem[];
  };
  methodology: {
    tag: string;
    heading: string;
    intro: string;
    stages: AboutStageItem[];
  };
  trustedCompanies: {
    kicker: string;
    heading: string;
  };
  manufacturing: {
    tag: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    imageMain: string;
    imageMainAlt: string;
    imageInset: string;
    imageInsetAlt: string;
    specs: AboutFactorySpecItem[];
    locations: AboutLocationItem[];
  };
  closing: {
    title: string;
    ctaLabel: string;
    phone: string;
  };
}

export interface ProjectsPageCmsData {
  hero: {
    metaLeft: string;
    metaRight: string;
    overline: string;
    headlineLine1: string;
    headlineLine2Italic: string;
    headlineLine2Plain: string;
    summary: string;
    image: string;
    metrics: { num: string; label: string }[];
  };
  craftSection: {
    tag: string;
    heading: string;
    copy: string;
    ctaLabel: string;
    wiperLabels: string[];
  };
  closingBand: {
    title: string;
    ctaLabel: string;
  };
}

export interface ContactPageCmsData {
  eyebrow: string;
  title: string;
  lead: string;
  officeLabel: string;
  address: string;
  addressMapUrl?: string;
  locations?: LocationLinkItem[];
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  hours: string;
}

export interface ModularKitchenCmsData {
  hero: typeof KITCHEN_HERO;
  philosophyIntro: typeof PHILOSOPHY_INTRO;
  philosophyTabs: PhilosophyTab[];
  collectionsTag: string;
  collectionsHeading: string;
  collections: KitchenSystem[];
  materialsTag: string;
  materialsHeading: string;
  materialsLead: string;
  materials: MaterialSwatch[];
  servicesTag: string;
  servicesHeading: string;
  servicesLead: string;
  services: KitchenServiceItem[];
  catalogueTag: string;
  catalogueHeading: string;
  downloadsTag: string;
  downloadsHeading: string;
  downloadsLead: string;
  downloads: TradeDownloadItem[];
  consultation: {
    kicker: string;
    heading: string;
    subcopy: string;
    showroomName: string;
    address: string;
    hours: string;
    phone: string;
    email: string;
    projectTypes: string[];
    layoutPreferences: KitchenLayoutType[];
  };
}

export interface CmsData {
  song: SongCmsData;
  site_navigation: SiteNavigationCmsData;
  home_hero: HomeHeroCmsData;
  home_stats: HomeStatsCmsData;
  home_copy: HomeCopyCmsData;
  home_departments: DepartmentData[];
  home_selected_projects: FeaturedProject[];
  home_transition: HomeTransitionCmsData;
  home_before_after: BeforeAfterPair[];
  home_turnkey: HomeTurnkeyCmsData;
  home_clients: HomeClientsCmsData;
  home_enquiry: HomeEnquiryCmsData;
  projects: ProjectRecord[];
  footer_contact: FooterContactCmsData;
  about_page: AboutPageCmsData;
  projects_page: ProjectsPageCmsData;
  contact_page: ContactPageCmsData;
  modular_kitchen_page: ModularKitchenCmsData;
}

export type CmsSectionKey = keyof CmsData;

export const CMS_DEFAULTS: CmsData = {
  song: {
    enabled: true,
    src: "/assets/audio/arulo-serene-view.mp3",
    title: "Serene View",
    artist: "Arulo",
    volume: 0.18,
  },
  site_navigation: {
    brandText: "KBP Interior Projects",
    logoDark: "/images/logos/kbp-mark-dark.png",
    logoLight: "/images/logos/kbp-mark-light.png",
    footerLogo: "/images/logos/kbp-red-white.png",
    headerCtaLabel: "Enquire",
    siteSwitcher: [
      { shortBrand: "KBP", label: "Website", href: "/" },
      { shortBrand: "KBP", label: "Modular Kitchen", href: "/kbp-modular-kitchen" },
    ],
    menuLinks: MENU_LINKS,
    menuEmail: "kbpinteriorprojects@gmail.com",
    modalTitle: "Contact Us",
    modalCloseLabel: "Close",
    modalFootText: "kbpinteriorprojects@gmail.com / Shilaj Circle, Ahmedabad",
    footerNavHeading: "01 · Navigation",
    footerSectorsHeading: "02 · Sectors",
    footerCapabilitiesHeading: "03 · Capabilities",
    footerOfficeHeading: "04 · Office & Workshops",
    footerLinks: [
      ...FOOTER_LINKS,
      { label: "Selected Projects", href: "/#work" },
      { label: "Core Sectors", href: "/about#sectors" },
    ],
    footerSectorLinks: [
      { label: "All Projects", href: "/projects#archive" },
      { label: "Residential", href: "/projects?sector=residential#archive" },
      { label: "Commercial", href: "/projects?sector=commercial#archive" },
      { label: "Hospitality", href: "/projects?sector=hospitality#archive" },
      { label: "Retail", href: "/projects?sector=retail#archive" },
    ],
    footerPracticeLinks: [
      { label: "Turnkey Disciplines (01–06)", href: "/#turnkey-scope" },
      { label: "Before & After Transformations", href: "/#construction" },
      { label: "Leadership & Legacy (1971)", href: "/about#founder" },
      { label: "Six-Stage Delivery Methodology", href: "/about#methodology" },
      { label: "In-House Ahmedabad Factories", href: "/about#factories" },
    ],
    footerShareLabel: "Share",
    footerBackToTopLabel: "Back to top ↑",
    footerPortfolioLabel: "KBP Interior Projects Portfolio",
  },
  home_hero: {
    srHeading: HERO_CONFIG.srHeading,
    line1: HERO_CONFIG.line1,
    line2: HERO_CONFIG.line2,
    touchHint: HERO_CONFIG.touchHint,
    intro: HERO_CONFIG.intro,
    ctaLabel: HERO_CONFIG.ctaLabel,
    ctaHref: "/projects",
    caption: HERO_CONFIG.caption,
    scrollLabel: "Scroll",
    enterButtonLabel: "Explore KBP",
    enterSoundOn: "Sound on",
    enterSoundOff: "Sound off",
    enterSoundTap: "Enter with sound",
    photo: HERO_CONFIG.photo,
    photoLg: HERO_CONFIG.photoLg,
    photo4k: HERO_CONFIG.photo4k,
    photoPortrait: HERO_CONFIG.photoPortrait,
    pencilColour: HERO_CONFIG.pencilColour,
    pencilLines: HERO_CONFIG.pencilLines,
    pencilColourSm: HERO_CONFIG.pencilColourSm,
    pencilLinesSm: HERO_CONFIG.pencilLinesSm,
    svgDrawing: HERO_CONFIG.svgDrawing,
    alt: HERO_CONFIG.alt,
  },
  home_stats: {
    number: "1.4",
    suffix: "M+",
    label:
      "Sq. ft. of turnkey interiors delivered since 1971 · Ahmedabad & Pan-India",
    image: "/images/sections/stats-courtyard-banner-hd.webp",
    imageAlt:
      "KBP Interior Projects — turnkey studio and custom courtyard craftsmanship.",
  },
  home_copy: {
    departmentsKicker: "Departments",
    selectedProjectsPrefix: "Selected Projects · 01 —",
    selectedProjectsCta: "See all projects",
    selectedProjectsHref: "/projects",
    beforeAfterMark: "/images/logos/kbp-original.png",
    beforeAfterHeadline: "Same four walls.\nCompletely different story.",
    beforeAfterSubLeft: "Six integrated disciplines",
    beforeAfterSubRight: "From site readiness to final handover",
    beforeLabel: "On site",
    afterLabel: "Handed over",
  },
  home_departments: DEPARTMENTS,
  home_selected_projects: SELECTED_PROJECTS,
  home_transition: {
    interludeImage: "/images/sections/interlude-lake-pavilion-1080.webp",
    interludeImageLg: "/images/sections/interlude-lake-pavilion-1600.webp",
    interludeAlt:
      "Contemporary glass-walled pavilion at blue hour reflected in still water.",
    interludeObjectPosition: "66% 50%",
    interludeHeadline: "Executed on site. Built in our workshops.",
    interludePrimaryCta: "Connect with us",
    interludeSecondaryCta: "About KBP Interior Projects",
    interludeSecondaryHref: "/about",
    fromLine: "From Planning",
    fromMark: "/images/logos/kbp-red-white.png",
    toLine: "To Final Handover",
    toSub: "Turnkey interiors — from planning to final handover",
    toLinkLabel: "Explore our work",
    toLinkHref: "/projects",
    toMark: "/images/logos/kbp-original.png",
  },
  home_before_after: BEFORE_AFTER_PAIRS,
  home_turnkey: {
    kicker: "Turnkey Interior Scope · 01 — 06",
    heading: "Six disciplines. Singular accountability.",
    lead: "Every turnkey project unites pre-execution review, civil works, MEP engineering, workshop fabrication, surface craft, hardware, and precision handover under one roof.",
    defaultStatus: "Scope: Full Turnkey (01–06)",
    ctaLabel: "Start a turnkey project",
    disciplines: TURNKEY_DISCIPLINES.map((d) => ({
      id: d.id,
      number: d.number,
      title: d.title,
      summary: d.summary,
      items: [...d.items],
    })),
  },
  home_enquiry: {
    image: "/images/sections/enquiry-garden-facade-1600.webp",
    imageAlt: "KBP Interior Projects studio pavilion and garden facade.",
    headline: "Built with permanence.",
    ctaLabel: "Start a project",
    caption: "Build your next space",
  },
  projects: PROJECTS_CATALOG,
  home_clients: {
    header: {
      kicker: CLIENTS_HEADER.kicker,
      title: CLIENTS_HEADER.title,
      subtitle: CLIENTS_HEADER.subtitle,
    },
    sectors: CLIENT_SECTORS,
    logos: [
      { id: "honda", name: "Honda", src: "/images/logos/clients/honda.svg", height: 52 },
      { id: "hyundai", name: "Hyundai", src: "/images/logos/clients/hyundai.svg", height: 46 },
      { id: "mahindra", name: "Mahindra", src: "/images/logos/clients/mahindra.svg", height: 46 },
      { id: "karcher", name: "Kärcher", src: "/images/logos/clients/karcher.svg", height: 36 },
      { id: "torrent-power", name: "Torrent Power", src: "/images/logos/clients/torrent-power.svg", height: 40 },
      { id: "torrent-pharma", name: "Torrent Pharma", src: "/images/logos/clients/torrent-pharma.svg", height: 30 },
      { id: "intas-pharma", name: "Intas Pharmaceuticals", src: "/images/logos/clients/intas-pharma.svg", height: 42 },
      { id: "eris", name: "Eris Lifesciences", src: "/images/logos/clients/eris.svg", height: 46 },
      { id: "havmor", name: "Havmor", src: "/images/logos/clients/havmor.svg", height: 40 },
      { id: "cept-university", name: "CEPT University", src: "/images/logos/clients/cept-university.svg", height: 40 },
    ],
  },
  footer_contact: {
    brandKicker: "KBP Interior Projects · Est. 1971 · Ahmedabad & India",
    tagline: "Your issued drawings. Built to endure.",
    ctaLabel: "Request a Project Review",
    studioName: "KBP Interior Projects — Head Office",
    address:
      "GF-24, The Orchid Shopping Mall, Nr. Thaltej Metro Station, Ahmedabad-380054",
    addressMapUrl:
      "https://www.google.com/maps/search/?api=1&query=The%20Orchid%20Shopping%20Mall%2C%20Thaltej%20Metro%20Station%2C%20Ahmedabad%20380054",
    workshopsLine:
      "Manufacturing Units: Shilaj Flagship Workshop & Gota Meldi Estate",
    locations: [
      {
        id: "head-office",
        label: "Head Office",
        address:
          "GF-24, The Orchid Shopping Mall, Nr. Thaltej Metro Station, Ahmedabad-380054",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=The%20Orchid%20Shopping%20Mall%2C%20Thaltej%20Metro%20Station%2C%20Ahmedabad%20380054",
      },
      {
        id: "shilaj-workshop",
        label: "Shilaj Flagship Workshop",
        address: "Shilaj, Ahmedabad, Gujarat",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Shilaj%2C%20Ahmedabad%2C%20Gujarat",
      },
      {
        id: "gota-unit",
        label: "Gota Meldi Estate Unit",
        address: "Gota Meldi Estate, Ahmedabad, Gujarat",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Gota%20Meldi%20Estate%2C%20Ahmedabad%2C%20Gujarat",
      },
    ],
    phone: "+91 98980 87682",
    email: "kbpinteriorprojects@gmail.com",
    hours: "Monday — Saturday · 10:00 AM to 9:00 PM IST",
    instagramUrl: "https://www.instagram.com/kbpinteriorprojects/",
    linkedinUrl: "https://www.linkedin.com/",
    facebookUrl: "",
    youtubeUrl: "",
    xUrl: "",
    pinterestUrl: "",
    whatsappUrl: "https://wa.me/919898087682",
    copyright: "© 2026 KBP Interior Projects",
  },
  about_page: {
    hero: {
      metaLeft: "KBP Interior Projects · Plan · Create · Deliver",
      phone1: "+91 98980 87683",
      phone2: "+91 78020 00567",
      email: "kbpinteriorprojects@gmail.com",
      overline: "KBP Interior Projects · Ahmedabad",
      headlineLine1: "Crafted Since",
      headlineLine2: "1971.",
      summary:
        "A third-generation turnkey interior and exterior contracting practice executing residences, workplaces, hospitality venues, and retail flagships across India with factory precision.",
      image: "/images/projects/house-of-verandahs-cover.webp",
      metrics: [
        { num: "1971.", label: "55+ Years Heritage · Fine Carpentry" },
        { num: "1.4M+", label: "Sq. Ft. Executed Pan-India" },
        { num: "200+", label: "In-House Craftsmen & Engineers" },
        { num: "02", label: "Dedicated Ahmedabad Factories" },
      ],
    },
    heritageTag: "Our Heritage & Evolution",
    chapters: [
      {
        src: "/images/departments/millwork-timber-living.webp",
        alt: "Fine woodworking and custom joinery craftsmanship in Ahmedabad",
        tab: "1971",
        kicker: "01 · The Foundation",
        title: "Bespoke Carpentry & Joinery.",
        copy: "KBP Interior Projects began in Ahmedabad as a workshop rooted in bespoke woodworking, custom joinery, and precision furniture contracting. Grounded in hands-on discipline and material integrity, the practice became a trusted collaborator for discerning homeowners and project teams.",
        stat: "55+ Yrs",
        statDesc: "Woodworking & joinery heritage since 1971",
      },
      {
        src: "/images/departments/design-analysis-materials.webp",
        alt: "Full-spectrum interior and exterior contracting execution",
        tab: "2015",
        kicker: "02 · Turnkey Expansion",
        title: "Integrated Interior & Exterior Contracting.",
        copy: "Guided by the need for singular accountability on complex commercial and residential projects, KBP evolved into a comprehensive turnkey practice—uniting civil works, MEP engineering, bespoke millwork, and surface finishing under one roof.",
        stat: "1.4M+",
        statDesc: "Square feet delivered across pan-India turnkey projects",
      },
      {
        src: "/images/projects/green-hills-cover.webp",
        alt: "Pan-India turnkey delivery and KBP Modular Kitchens studio",
        tab: "Today",
        kicker: "03 · Pan-India Scale",
        title: "Pan-India Delivery & Modular Kitchens.",
        copy: "Operating across Ahmedabad, Gujarat, and major metropolitan centres nationwide with 125–200 craftsmen, engineers, and senior specialists, KBP delivers enduring environments—supported by two dedicated manufacturing units and our KBP Modular Kitchens division.",
        stat: "200+",
        statDesc: "In-house specialists & dedicated manufacturing facilities",
      },
    ],
    founder: {
      sectionTag: "Leadership & Ethos",
      name: "Jigneshbhai K. Panchal",
      role: "Principal & Managing Director · Second-Generation Master Craftsman",
      bio: "Stepping into the workshop in the early nineties, Jigneshbhai transformed KBP from a boutique carpentry practice into a pan-India turnkey execution house—uniting multi-factory millwork capacity with single-point site engineering.",
      quote:
        "A vision is only a promise; true craft is proven at the joint, the tolerance, and the day the client walks in on schedule.",
      image: "/images/projects/rubamin-hq-cover.webp",
      imageAlt:
        "Precision craftsmanship and studio execution under Jigneshbhai K. Panchal",
      captionLeft: "Jigneshbhai K. Panchal",
      captionRight: "Shilaj Workshop · Ahmedabad",
      pillarsTag: "Core Operating Pillars",
      pillars: [
        {
          num: "01",
          title: "Direct Factory Craft",
          detail:
            "In-house fabrication across our Shilaj and Gota facilities paired with direct procurement preserves specified material grades while eliminating unnecessary intermediaries.",
        },
        {
          num: "02",
          title: "Senior-Led Stewardship",
          detail:
            "Disciplined governance connecting Project Operations, Planning, Finance, Procurement, Logistics, Factory Production, and On-Site Supervision under single-point accountability.",
        },
        {
          num: "03",
          title: "Foreseen Site Resolution",
          detail:
            "Decades of greenfield and adaptive projects across complex corporate and clinical environments prepare our site engineers to resolve challenges before schedules slip.",
        },
      ],
    },
    sectorsSection: {
      tag: "7 Core Sectors Served",
      heading: "Across typologies and scales.",
      ctaLabel: "Explore Portfolio ↗",
      cards: [
        {
          id: "luxury-residences",
          name: "Luxury Residences & Penthouses",
          code: "01",
          image: "/images/departments/millwork-timber-living.webp",
          alt: "Luxury Residences & Penthouses",
          sector: "residential",
        },
        {
          id: "corporate-hq",
          name: "Corporate HQs & Branch Networks",
          code: "02",
          image: "/images/projects/torrent-campus-facade.webp",
          alt: "Corporate Headquarters & Branch Networks",
          sector: "commercial",
        },
        {
          id: "pharma-rd",
          name: "Pharmaceutical & R&D Campuses",
          code: "03",
          image: "/images/projects/elevated-pavilion-exterior.webp",
          alt: "Pharmaceutical & R&D Campuses",
          sector: "commercial",
        },
        {
          id: "resorts-cafes-lounges",
          name: "Hotels, Resorts, Cafés & Lounges",
          code: "04",
          image: "/images/departments/furnishings-pond-dining.webp",
          alt: "Hotels, Resorts, Cafés & Lounges",
          sector: "hospitality",
        },
        {
          id: "hospitals-healthcare",
          name: "Hospitals & Healthcare Centres",
          code: "05",
          image: "/images/departments/civil-marble-hall.webp",
          alt: "Hospitals & Healthcare Centres",
          sector: "commercial",
        },
        {
          id: "malls-retail-clubs",
          name: "Malls, Retail Flagships & Club Houses",
          code: "06",
          image: "/images/projects/club-o7-court.webp",
          alt: "Malls, Retail Flagships & Club Houses",
          sector: "retail",
        },
        {
          id: "universities-education",
          name: "Universities & Educational Institutions",
          code: "07",
          image: "/images/projects/club-o7-water-venue.webp",
          alt: "Universities & Educational Institutions",
          sector: "hospitality",
        },
      ],
    },
    methodology: {
      tag: "Delivery Methodology",
      heading: "Six stages to handover.",
      intro:
        "Every turnkey project follows a disciplined six-stage governance protocol from drawing verification to ready-to-occupy handover.",
      stages: [
        {
          num: "01",
          title: "Drawing & Scope Review",
          copy: "Scope review against client-issued drawings, material specifications, and phased execution planning.",
        },
        {
          num: "02",
          title: "Site Coordination & Submittals",
          copy: "Reviewing client-issued plans, aligning MEP rough-in points, and preparing factory production specs prior to cutting.",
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
          copy: "Exhaustive quality audit, zero-snag closure, meticulous detailing, and occupation-ready handover delivered strictly to schedule.",
        },
      ],
    },
    trustedCompanies: {
      kicker: "Trusted by",
      heading: "Trusted by leading companies",
    },
    manufacturing: {
      tag: "In-House Manufacturing",
      heading: "Two Ahmedabad Factories.",
      paragraph1:
        "Our Shilaj flagship workshop and Gota Meldi Estate unit run parallel off-site fabrication alongside on-site civil and MEP works—protecting tolerance, finish consistency, and handover schedules.",
      paragraph2:
        "Equipped with imported edge-banders, calibrated panel saws, and centralized dust-extracted finishing bays, every wardrobe, acoustic wall panel, and bespoke fixture is dry-fitted before dispatch.",
      imageMain: "/images/departments/mep-dining-hall.webp",
      imageMainAlt: "KBP Shilaj flagship woodworking facility",
      imageInset: "/images/departments/millwork-bedroom-joinery.webp",
      imageInsetAlt: "Precision workshop finishing and turnkey installation",
      specs: [
        {
          key: "Unit 01 · Shilaj Flagship (5,500 Sq. Ft.)",
          val: "Bespoke joinery, veneer matching, fine finishing & mock-up assembly near Suramya-7 Road, Shilaj Village",
        },
        {
          key: "Unit 02 · Gota Meldi Estate",
          val: "1137/4 Meldi Estate, Gota — bulk panel processing, Optimus multi-head boring & Pan-India commercial dispatch",
        },
        {
          key: "Imported Woodworking Lines",
          val: "High-speed roller edge-banders, calibrated panel saws & centralized dust-extracted production bays",
        },
        {
          key: "Parallel Off-Site Fabrication",
          val: "Factory fabrication runs simultaneously with on-site civil and MEP works to compress handover timelines",
        },
      ],
      locations: [
        {
          title: "Head Office (Ahmedabad)",
          copy: "Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd, Thaltej, Ahmedabad — 380058",
        },
        {
          title: "KBP Modular Kitchens",
          copy: "Factory Kitchen Systems & Bespoke Workshop Studio · Shilaj Circle, Ahmedabad",
        },
        {
          title: "Manufacturing Units",
          copy: "Unit 01: Near Suramya-7 Road, Shilaj Village · Unit 02: 1137/4 Meldi Estate, Gota, Ahmedabad",
        },
        {
          title: "Direct Inquiries",
          copy: "kbpinteriorprojects@gmail.com · +91 98980 87683 · Monday to Saturday, 10:00 AM — 7:00 PM",
        },
      ],
    },
    closing: {
      title: "Let's shape your next enduring space.",
      ctaLabel: "Start a Turnkey Brief ↗",
      phone: "+91 98980 87683",
    },
  },
  projects_page: {
    hero: {
      metaLeft: "KBP Interior Projects · Turnkey Portfolio",
      metaRight: "Ahmedabad & Pan-India · Since 1971",
      overline: "Selected Projects",
      headlineLine1: "Spaces Shaped",
      headlineLine2Italic: "In Matter &",
      headlineLine2Plain: "Light.",
      summary:
        "Private residences, corporate headquarters, hospitality venues, and retail flagships executed from approved plans through workshop joinery and zero-snag handover.",
      image: "/images/sections/projects-archive-hero-1600.webp",
      metrics: [
        { num: "1.4M+", label: "Sq. Ft. Executed" },
        { num: "04", label: "Core Categories" },
        { num: "06", label: "Turnkey Disciplines" },
        { num: "1971.", label: "Ahmedabad & Pan-India" },
      ],
    },
    craftSection: {
      tag: "Before & After",
      heading: "From bare slab to lived-in interiors.",
      copy: "Scroll through KBP site studies — tracing bare masonry, concealed MEP infrastructure, and bespoke workshop joinery as they resolve into completed interiors.",
      ctaLabel: "Request a Project Review ↗",
      wiperLabels: [
        "Living · Glass & Stone",
        "Office · Timber & Marble",
        "Showroom · Ceiling & Display",
      ],
    },
    closingBand: {
      title: "Ready to build a space that endures?",
      ctaLabel: "Submit Project Brief ↗",
    },
  },
  contact_page: {
    eyebrow: "Contact Us",
    title: "Begin a conversation.",
    lead: "Share your project brief and sector below. A senior director from our project team will respond directly.",
    officeLabel: "Office",
    address:
      "GF-24, The Orchid Shopping Mall, Nr. Thaltej Metro Station, Ahmedabad-380054",
    addressMapUrl:
      "https://www.google.com/maps/search/?api=1&query=The%20Orchid%20Shopping%20Mall%2C%20Thaltej%20Metro%20Station%2C%20Ahmedabad%20380054",
    locations: [
      {
        id: "head-office",
        label: "Head Office",
        address:
          "GF-24, The Orchid Shopping Mall, Nr. Thaltej Metro Station, Ahmedabad-380054",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=The%20Orchid%20Shopping%20Mall%2C%20Thaltej%20Metro%20Station%2C%20Ahmedabad%20380054",
      },
      {
        id: "shilaj-workshop",
        label: "Shilaj Flagship Workshop",
        address: "Shilaj, Ahmedabad, Gujarat",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Shilaj%2C%20Ahmedabad%2C%20Gujarat",
      },
      {
        id: "gota-unit",
        label: "Gota Meldi Estate Unit",
        address: "Gota Meldi Estate, Ahmedabad, Gujarat",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Gota%20Meldi%20Estate%2C%20Ahmedabad%2C%20Gujarat",
      },
    ],
    emailLabel: "Email",
    email: "kbpinteriorprojects@gmail.com",
    phoneLabel: "Phone",
    phone: "+91 98980 87682",
    hours: "Monday — Saturday · 10:00 AM to 9:00 PM IST",
  },
  modular_kitchen_page: {
    hero: KITCHEN_HERO,
    philosophyIntro: PHILOSOPHY_INTRO,
    philosophyTabs: PHILOSOPHY_TABS,
    collectionsTag: "02 · SIGNATURE KITCHEN SYSTEMS",
    collectionsHeading: "Modular typologies for every plan.",
    collections: KITCHEN_COLLECTIONS,
    materialsTag: "03 · MATERIALS & FINISHES",
    materialsHeading: "Tactile permanence across every surface.",
    materialsLead:
      "Select or hover any sample below to inspect macro grain character, kiln durability tolerances, and workshop edge specifications.",
    materials: MATERIAL_SWATCHES,
    servicesTag: "04 · MODULAR KITCHEN SERVICES",
    servicesHeading: "Single-point fabrication from plan to installation.",
    servicesLead:
      "Every kitchen we build is verified manually on site against your drawings, precision-milled in our Shilaj and Gota facilities, and fitted with clean factory joinery.",
    services: KITCHEN_SERVICES,
    catalogueTag: "KITCHEN STYLES WE BUILD",
    catalogueHeading: "Browse the modular kitchen typologies we manufacture.",
    downloadsTag: "05 · TRADE & SPECIFICATIONS",
    downloadsHeading: "Technical documentation for project teams & clients.",
    downloadsLead:
      "Download verified specification sheets, material maintenance protocols, and pre-installation MEP schedules.",
    downloads: TRADE_DOWNLOADS,
    consultation: {
      ...CONSULTATION_INFO,
      projectTypes: [...CONSULTATION_INFO.projectTypes],
      layoutPreferences: [...CONSULTATION_INFO.layoutPreferences],
    },
  },
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function deepMerge<T>(defaults: T, incoming: unknown): T {
  if (incoming === undefined || incoming === null) return defaults;
  if (Array.isArray(defaults)) {
    return (Array.isArray(incoming) ? incoming : defaults) as T;
  }
  if (isPlainObject(defaults) && isPlainObject(incoming)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const k of Object.keys(incoming)) {
      if (k in defaults) {
        out[k] = deepMerge(defaults[k], incoming[k]);
      } else {
        out[k] = incoming[k];
      }
    }
    return out as T;
  }
  return incoming as T;
}

export function mergeCmsWithDefaults(
  remote: Record<string, unknown>
): CmsData {
  const result = { ...CMS_DEFAULTS } as Record<string, unknown>;
  for (const key of Object.keys(CMS_DEFAULTS) as CmsSectionKey[]) {
    const val = remote[key];
    if (val === undefined || val === null) continue;
    result[key] = deepMerge(CMS_DEFAULTS[key], val);
  }
  return result as unknown as CmsData;
}
