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
  type ProjectSectorId,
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
import type { MobileAspectRatio } from "@/lib/mobile-aspect";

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
  mobileImage?: string;
  mobileAspect?: MobileAspectRatio;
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
  interludeMobileImage?: string;
  interludeMobileAspect?: MobileAspectRatio;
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
  mobileImage?: string;
  mobileAspect?: MobileAspectRatio;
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
  usePhoneForWhatsApp?: boolean;
  copyright: string;
}

export interface AboutMetricItem {
  num: string;
  label: string;
}

export interface AboutChapterItem {
  src: string;
  mobileAspect?: MobileAspectRatio;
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

export interface AboutLeaderProfile {
  name: string;
  role: string;
  bio: string;
  paragraphs?: string[];
  image: string;
  mobileImage?: string;
  mobileAspect?: MobileAspectRatio;
  imageAlt: string;
}

export interface AboutSectorCardItem {
  id: string;
  code: string;
  name: string;
  image: string;
  mobileAspect?: MobileAspectRatio;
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
  sharedContact?: boolean;
  title: string;
  copy: string;
}

export interface AboutPageCmsData {
  hero: {
    metaLeft: string;
    phone2: string;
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
    paragraphs?: string[];
    successors: [string, string];
    successorRole: string;
    successorBio: string;
    leaders: AboutLeaderProfile[];
    image: string;
    mobileImage?: string;
    mobileAspect?: MobileAspectRatio;
    imageAlt: string;
    captionLeft: string;
    captionRight: string;
    familyPhoto?: {
      image: string;
      mobileImage?: string;
      mobileAspect?: MobileAspectRatio;
      alt: string;
      caption?: string;
    };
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
    imageMainMobileAspect?: MobileAspectRatio;
    imageMainAlt: string;
    imageInset: string;
    imageInsetMobileAspect?: MobileAspectRatio;
    imageInsetAlt: string;
    specs: AboutFactorySpecItem[];
    locations: AboutLocationItem[];
  };
  closing: {
    title: string;
    ctaLabel: string;
  };
}

export type ProjectsBeforeAfterTabKey = "all" | ProjectSectorId;

export interface ProjectsBeforeAfterItem extends BeforeAfterPair {
  label?: string;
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
  beforeAfterByTab?: Partial<
    Record<ProjectsBeforeAfterTabKey, ProjectsBeforeAfterItem[]>
  >;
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
  phoneLabel: string;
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
    projectTypes: string[];
    layoutPreferences: KitchenLayoutType[];
  };
}

export interface CmsData {
  site_seo: { homeTitle: string; kitchenTitle: string };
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
  site_seo: {
    homeTitle: "Turnkey Interior Contractors in Ahmedabad | KBP Interior Projects",
    kitchenTitle: "Modular Furniture Manufacturer in Ahmedabad | KBP Modular Furniture",
  },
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
      { shortBrand: "KBP", label: "Modular Furniture", href: "/kbp-modular-kitchen" },
    ],
    menuLinks: MENU_LINKS,
    modalTitle: "Tell us about your project.",
    modalCloseLabel: "Close",
    modalFootText: "{email} / Shilaj Circle, Ahmedabad",
    footerNavHeading: "01 · Navigation",
    footerSectorsHeading: "02 · Sectors",
    footerCapabilitiesHeading: "03 · Services",
    footerOfficeHeading: "04 · Office & workshops",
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
      { label: "Retail & Showroom", href: "/projects?sector=retail#archive" },
    ],
    footerPracticeLinks: [
      { label: "Turnkey services (01–06)", href: "/#turnkey-scope" },
      { label: "Before & after projects", href: "/#construction" },
      { label: "Leadership & history (1974)", href: "/about#founder" },
      { label: "Six-step project process", href: "/about#methodology" },
      { label: "Manufacturing units", href: "/about#factories" },
    ],
    footerShareLabel: "Share",
    footerBackToTopLabel: "Back to top ↑",
    footerPortfolioLabel: "All completed projects",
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
    label: "sq. ft. executed and handed over since 1974",
    image: "/images/sections/stats-courtyard-banner-hd.webp",
    imageAlt:
      "KBP Interior Projects — completed courtyard and interior execution.",
  },
  home_copy: {
    departmentsKicker: "Our six services",
    selectedProjectsPrefix: "Selected projects · 01 —",
    selectedProjectsCta: "See all projects",
    selectedProjectsHref: "/projects",
    beforeAfterMark: "/images/logos/kbp-original.png",
    beforeAfterHeadline: "Same four walls.\nCompletely different story.",
    beforeAfterSubLeft: "Six connected services",
    beforeAfterSubRight: "From site preparation to final handover",
    beforeLabel: "On site",
    afterLabel: "Handed over",
  },
  home_departments: DEPARTMENTS,
  home_selected_projects: SELECTED_PROJECTS,
  home_transition: {
    interludeImage: "/images/sections/interlude-lake-pavilion-1080.webp",
    interludeImageLg: "/images/sections/interlude-lake-pavilion-1600.webp",
    interludeAlt:
      "Completed glass-walled pavilion at blue hour reflected in still water.",
    interludeObjectPosition: "66% 50%",
    interludeHeadline: "Built in our workshops. Completed on site.",
    interludePrimaryCta: "Discuss your project",
    interludeSecondaryCta: "About KBP Interior Projects",
    interludeSecondaryHref: "/about",
    fromLine: "From approved drawings",
    fromMark: "/images/logos/kbp-red-white.png",
    toLine: "To final handover",
    toSub: "Turnkey interior execution — from site preparation to final handover",
    toLinkLabel: "Explore our projects",
    toLinkHref: "/projects",
    toMark: "/images/logos/kbp-original.png",
  },
  home_before_after: BEFORE_AFTER_PAIRS,
  home_turnkey: {
    kicker: "Turnkey interior execution · 01 — 06",
    heading: "Six services. One responsible project team.",
    lead: "Every turnkey project brings together site preparation, civil works, MEP (Mechanical, Electrical and Plumbing), factory-made furniture and custom joinery, interior finishes, hardware, and final handover under one roof.",
    defaultStatus: "Scope: Full turnkey (01–06)",
    ctaLabel: "Discuss your project",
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
    imageAlt: "Completed interior pavilion and garden facade by KBP Interior Projects.",
    headline: "Built to last.",
    ctaLabel: "Discuss your project",
    caption: "Start your next project",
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
    brandKicker: "KBP Interior Projects · Est. 1974 · Ahmedabad & India",
    tagline: "From approved drawings to final handover.",
    ctaLabel: "Discuss your project",
    studioName: "KBP Interior Projects — Head Office",
    address:
      "GF-24, The Orchid Shopping Mall, Nr. Thaltej Metro Station, Ahmedabad-380054",
    addressMapUrl:
      "https://www.google.com/maps/search/?api=1&query=The%20Orchid%20Shopping%20Mall%2C%20Thaltej%20Metro%20Station%2C%20Ahmedabad%20380054",
    workshopsLine:
      "Manufacturing Units: Shilaj Flagship Workshop & Upcoming Project – Santej (75,000 sq. ft.)",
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
        id: "santej-upcoming",
        label:
          "Upcoming Project – SR. 1817, Santej, Kalol, Gandhinagar (75,000 sq. ft.)",
        address: "SR. 1817, Santej, Kalol, Gandhinagar, Gujarat, India",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=SR.+1817%2C+Santej%2C+Kalol%2C+Gandhinagar%2C+Gujarat%2C+India",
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
    whatsappUrl: "",
    copyright: "© 2026 KBP Interior Projects",
  },
  about_page: {
    hero: {
      metaLeft: "KBP Interior Projects · Turnkey Interior Execution",
      phone2: "+91 78020 00567",
      overline: "KBP Interior Projects · Ahmedabad",
      headlineLine1: "Crafted since",
      headlineLine2: "1974.",
      summary:
        "A third-generation turnkey interior and exterior contracting company executing homes, offices, hospitality venues, and retail showrooms across India with factory-made furniture and custom joinery.",
      image: "/images/projects/house-of-verandahs-cover.webp",
      metrics: [
        { num: "1974.", label: "52+ years in custom carpentry" },
        { num: "1.4M+", label: "Sq. ft. executed across India" },
        { num: "200+", label: "In-house craftsmen and engineers" },
        { num: "02", label: "Manufacturing units (1 upcoming)" },
      ],
    },
    heritageTag: "Our history",
    chapters: [
      {
        src: "/images/departments/millwork-timber-living.webp",
        alt: "Custom carpentry and joinery workshop work in Ahmedabad",
        tab: "1974",
        kicker: "01 · Our beginning",
        title: "Custom carpentry and joinery.",
        copy: "KBP Interior Projects started in Ahmedabad as a workshop focused on custom carpentry, joinery, and furniture contracting. Careful workmanship and honest materials earned the trust of homeowners and project teams.",
        stat: "52+ Yrs",
        statDesc: "Carpentry and joinery experience since 1974",
      },
      {
        src: "/images/departments/design-analysis-materials.webp",
        alt: "Material samples prepared for turnkey interior and exterior contracting",
        tab: "2008",
        kicker: "02 · Full turnkey execution",
        title: "Complete interior and exterior contracting.",
        copy: "To give clients one responsible team on complex commercial and residential projects, KBP expanded into full turnkey execution — combining civil works, MEP (Mechanical, Electrical and Plumbing), custom joinery, factory-made furniture, and interior finishes.",
        stat: "1.4M+",
        statDesc: "Sq. ft. completed across India",
      },
      {
        src: "/images/projects/green-hills-cover.webp",
        alt: "Completed turnkey project and KBP Modular Furniture division",
        tab: "Today",
        kicker: "03 · Present day",
        title: "Pan-India execution and modular furniture.",
        copy: "Working across Ahmedabad, Gujarat, and major cities in India with 125–200 craftsmen, engineers, and site specialists, KBP executes projects supported by our Shilaj manufacturing unit, an upcoming 75,000 sq. ft. facility in Santej, and our KBP Modular Furniture division.",
        stat: "200+",
        statDesc: "In-house team · 1 active unit & 1 upcoming",
      },
    ],
    founder: {
      sectionTag: "Leadership",
      name: "Bansilal P. Pawar",
      role: "Founder · 1974",
      bio: "Bansilal P. Pawar arrived in Ahmedabad in 1974 and began by undertaking furniture and labour work at different project sites. He established MBP Interior Furniture in 1990 and his first independent workshop in 2002 — building the foundation of craftsmanship, perseverance and dedication carried forward by KBP Interior Projects today.",
      paragraphs: [
        "In 1974, Bansilal P. Pawar arrived in Ahmedabad with humble beginnings and a strong determination to build a better future, starting out in furniture and labor work across various project sites where he gained hands-on experience in craftsmanship and interior execution.",
        "After years of dedication, he established MBP Interior Furniture in 1990 and continued working directly on-site until 2002, when he opened his first workshop—a major milestone in his career.",
        "Today, his perseverance, skill, and commitment to hard work live on as the foundation of the family legacy carried forward by KBP Interior Projects.",
      ],
      successors: ["Kishor B. Pawar", "Rahul B. Pawar"],
      successorRole: "Second generation",
      successorBio: "From humble beginnings in 1974 to the establishment of MBP Interior Furniture in 1990, the first workshop in 2002 and the involvement of the next generation, the Pawar family's journey reflects decades of perseverance, craftsmanship and dedication. These milestones form the foundation of the legacy carried forward by KBP Interior Projects today.",
      leaders: [
        {
          name: "Kishor B. Pawar",
          role: "Second generation · Joined 2008",
          bio: "Joined the family business in 2008 while pursuing his education in interior design, combining academic knowledge with hands-on business experience.",
          paragraphs: [
            "Kishor B. Pawar joined the family business in 2008 while studying interior design, seamlessly balancing his education with hands-on experience in furniture manufacturing and interior execution.",
            "Building on the foundation laid by his father, Bansilal P. Pawar, he brings a fresh, next-generation perspective to KBP Interior Projects.",
            "His work reflects a deep dedication to continuous learning and carrying forward the family's legacy of craftsmanship.",
          ],
          image: "",
          imageAlt: "Portrait of Kishor B. Pawar",
        },
        {
          name: "Rahul B. Pawar",
          role: "Associate · Joined 2020",
          bio: "With an educational background in civil engineering, joined the business as an associate in 2020, bringing a complementary technical perspective to interior execution.",
          paragraphs: [
            "Rahul B. Pawar joined the family business as an associate in 2020, bringing a civil engineering background that complements the family's expertise in furniture manufacturing and interior execution.",
            "Building on his father Bansilal P. Pawar's foundation, he brings a technical perspective to KBP Interior Projects.",
            "He helps carry forward the family's legacy of craftsmanship and quality.",
          ],
          image: "",
          imageAlt: "Portrait of Rahul B. Pawar",
        },
      ],
      image: "",
      imageAlt: "Portrait of Bansilal P. Pawar",
      captionLeft: "Bansilal P. Pawar",
      captionRight: "Founder · 1974",
      pillarsTag: "How we work",
      pillars: [
        {
          num: "01",
          title: "In-house manufacturing",
          detail:
            "We make furniture and joinery in our Shilaj unit (with an upcoming 75,000 sq. ft. facility at Santej, Kalol, Gandhinagar) and source materials directly. This keeps material quality consistent and avoids unnecessary middlemen.",
        },
        {
          num: "02",
          title: "Experienced project supervision",
          detail:
            "Senior team members oversee operations, planning, finance, procurement, logistics, factory production, and daily site supervision under one responsible team.",
        },
        {
          num: "03",
          title: "Proactive site problem-solving",
          detail:
            "Years of working on new-build and active commercial and healthcare sites help our engineers spot issues early and keep schedules on track.",
        },
      ],
    },
    sectorsSection: {
      tag: "7 sectors we serve",
      heading: "Projects of every type and size.",
      ctaLabel: "Explore our projects ↗",
      cards: [
        {
          id: "luxury-residences",
          name: "Luxury Homes & Penthouses",
          code: "01",
          image: "/images/departments/millwork-timber-living.webp",
          alt: "Luxury homes and penthouses",
          sector: "residential",
        },
        {
          id: "corporate-hq",
          name: "Corporate Offices & Branch Networks",
          code: "02",
          image: "/images/projects/torrent-campus-facade.webp",
          alt: "Corporate offices and branch networks",
          sector: "commercial",
        },
        {
          id: "pharma-rd",
          name: "Pharmaceutical & R&D Campuses",
          code: "03",
          image: "/images/projects/elevated-pavilion-exterior.webp",
          alt: "Pharmaceutical and R&D campuses",
          sector: "commercial",
        },
        {
          id: "resorts-cafes-lounges",
          name: "Hotels, Resorts, Cafés & Lounges",
          code: "04",
          image: "/images/departments/furnishings-pond-dining.webp",
          alt: "Hotels, resorts, cafés and lounges",
          sector: "hospitality",
        },
        {
          id: "hospitals-healthcare",
          name: "Hospitals & Healthcare Centres",
          code: "05",
          image: "/images/departments/civil-marble-hall.webp",
          alt: "Hospitals and healthcare centres",
          sector: "commercial",
        },
        {
          id: "malls-retail-clubs",
          name: "Malls, Retail Showrooms & Club Houses",
          code: "06",
          image: "/images/projects/club-o7-court.webp",
          alt: "Malls, retail showrooms and club houses",
          sector: "retail",
        },
        {
          id: "universities-education",
          name: "Universities & Educational Institutions",
          code: "07",
          image: "/images/projects/club-o7-water-venue.webp",
          alt: "Universities and educational institutions",
          sector: "hospitality",
        },
      ],
    },
    methodology: {
      tag: "Project process",
      heading: "Six steps to final handover.",
      intro:
        "Every turnkey project follows a clear six-step project process, from reviewing approved drawings to final handover.",
      stages: [
        {
          num: "01",
          title: "Drawing & scope review",
          copy: "We review your approved drawings, material specifications, and site requirements to plan the work in clear phases.",
        },
        {
          num: "02",
          title: "Site coordination & technical drawings",
          copy: "We check site measurements against approved plans, align MEP (Mechanical, Electrical and Plumbing) points, and prepare production details before cutting begins.",
        },
        {
          num: "03",
          title: "Samples & approval",
          copy: "Physical material swatches, veneers, polishes, and mock-ups are shared for formal sign-off before factory production starts.",
        },
        {
          num: "04",
          title: "Final schedule sign-off",
          copy: "Technical details, site readiness checks, and milestone schedules are confirmed so all trades work in sequence.",
        },
        {
          num: "05",
          title: "Manufacturing & installation",
          copy: "Factory-made furniture and custom joinery are built in our Ahmedabad units while civil, MEP, and finishing works progress on site.",
        },
        {
          num: "06",
          title: "Final handover",
          copy: "We carry out final quality checks and corrections, deep cleaning, and detailing before handing over a ready-to-use space.",
        },
      ],
    },
    trustedCompanies: {
      kicker: "Clients",
      heading: "Companies we have worked with",
    },
    manufacturing: {
      tag: "In-house manufacturing",
      heading: "Our manufacturing facilities.",
      paragraph1:
        "Our Shilaj flagship workshop builds custom joinery and factory-made furniture while civil and MEP works move ahead on site — helping maintain accuracy, consistent finishes, and reliable schedules. A new 75,000 sq. ft. facility is upcoming at SR. 1817, Santej, Kalol, Gandhinagar.",
      paragraph2:
        "With imported edge-banding machines, calibrated panel saws, and centralised dust-extracted finishing bays, wardrobes, acoustic wall panels, and custom fixtures are checked and trial-fitted before dispatch.",
      imageMain: "/images/departments/mep-dining-hall.webp",
      imageMainAlt: "KBP Shilaj flagship manufacturing unit",
      imageInset: "/images/departments/millwork-bedroom-joinery.webp",
      imageInsetAlt: "Workshop finishing and on-site joinery installation",
      specs: [
        {
          key: "Unit 01 · Shilaj Flagship (5,500 Sq. Ft.)",
          val: "Custom joinery, veneer matching, fine finishing, and mock-up assembly near Suramya-7 Road, Shilaj Village",
        },
        {
          key: "Unit 02 · Upcoming Project (75,000 sq. ft.)",
          val: "SR. 1817, Santej, Kalol, Gandhinagar, Gujarat, India — upcoming manufacturing facility",
        },
        {
          key: "Imported woodworking lines",
          val: "High-speed roller edge-banders, calibrated panel saws, and centralised dust-extracted production bays",
        },
        {
          key: "Parallel factory production",
          val: "Factory production runs alongside on-site civil and MEP works to keep handover timelines short",
        },
      ],
      locations: [
        {
          title: "Head Office (Ahmedabad)",
          copy: "Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd, Thaltej, Ahmedabad — 380058",
        },
        {
          title: "KBP Modular Furniture",
          copy: "Factory Kitchen Systems & Custom Workshop Studio · Shilaj Circle, Ahmedabad",
        },
        {
          title: "Manufacturing Units",
          copy: "Unit 01: Near Suramya-7 Road, Shilaj Village, Ahmedabad · Unit 02 (Upcoming): SR. 1817, Santej, Kalol, Gandhinagar, Gujarat, India (75,000 sq. ft.)",
        },
        {
          title: "Direct enquiries",
          sharedContact: true,
          copy: "",
        },
      ],
    },
    closing: {
      title: "Ready to discuss your next interior project?",
      ctaLabel: "Discuss your project ↗",
    },
  },
  projects_page: {
    hero: {
      metaLeft: "KBP Interior Projects · Completed Work",
      metaRight: "Ahmedabad & India · Since 1974",
      overline: "Completed projects",
      headlineLine1: "Completed",
      headlineLine2Italic: "interior",
      headlineLine2Plain: "projects.",
      summary:
        "Homes, corporate offices, hospitality venues, and retail showrooms executed from approved drawings through factory-made joinery and final handover.",
      image: "/images/sections/projects-archive-hero-1600.webp",
      metrics: [
        { num: "1.4M+", label: "Sq. ft. executed" },
        { num: "04", label: "Project categories" },
        { num: "06", label: "Turnkey services" },
        { num: "1974.", label: "Ahmedabad & India" },
      ],
    },
    craftSection: {
      tag: "Before & after",
      heading: "From bare site to finished interior.",
      copy: "Scroll through completed KBP site transformations — from bare structure and concealed MEP (Mechanical, Electrical and Plumbing) works to custom joinery and finished interiors.",
      ctaLabel: "Discuss your project ↗",
      wiperLabels: [
        "Living room · Glass & stone",
        "Office · Timber & marble",
        "Showroom · Ceiling & display",
      ],
    },
    beforeAfterByTab: {
      all: [
        { ...BEFORE_AFTER_PAIRS[0], label: "Living room · Glass & stone" },
        { ...BEFORE_AFTER_PAIRS[1], label: "Office · Timber & marble" },
        { ...BEFORE_AFTER_PAIRS[2], label: "Showroom · Ceiling & display" },
      ],
      residential: [
        { ...BEFORE_AFTER_PAIRS[0], label: "Living room · Glass & stone" },
      ],
      commercial: [
        { ...BEFORE_AFTER_PAIRS[1], label: "Office · Timber & marble" },
      ],
      hospitality: [],
      retail: [
        { ...BEFORE_AFTER_PAIRS[2], label: "Showroom · Ceiling & display" },
      ],
    },
    closingBand: {
      title: "Planning an interior execution project?",
      ctaLabel: "Discuss your project ↗",
    },
  },
  contact_page: {
    eyebrow: "Contact us",
    title: "Tell us about your project.",
    lead: "Share your project details and category below. A senior member of our project team will get back to you.",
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
        id: "santej-upcoming",
        label:
          "Upcoming Project – SR. 1817, Santej, Kalol, Gandhinagar (75,000 sq. ft.)",
        address: "SR. 1817, Santej, Kalol, Gandhinagar, Gujarat, India",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=SR.+1817%2C+Santej%2C+Kalol%2C+Gandhinagar%2C+Gujarat%2C+India",
      },
    ],
    emailLabel: "Email",
    phoneLabel: "Phone",
  },
  modular_kitchen_page: {
    hero: KITCHEN_HERO,
    philosophyIntro: PHILOSOPHY_INTRO,
    philosophyTabs: PHILOSOPHY_TABS,
    collectionsTag: "02 · KITCHEN LAYOUTS",
    collectionsHeading: "Kitchen layouts for every home.",
    collections: KITCHEN_COLLECTIONS,
    materialsTag: "03 · MATERIALS & FINISHES",
    materialsHeading: "Durable materials and premium finishes.",
    materialsLead:
      "Select any sample below to view its texture, heat and scratch resistance, thickness, and care instructions.",
    materials: MATERIAL_SWATCHES,
    servicesTag: "04 · KITCHEN EXECUTION SERVICES",
    servicesHeading: "One team, from measurements to installation.",
    servicesLead:
      "Every kitchen is measured on site against your approved drawings, manufactured in our Shilaj unit (with an upcoming 75,000 sq. ft. facility at Santej), and installed by our own team.",
    services: KITCHEN_SERVICES,
    catalogueTag: "KITCHEN STYLES WE MANUFACTURE",
    catalogueHeading: "Explore modular furniture and kitchen layouts we build.",
    downloadsTag: "05 · SPECIFICATIONS & GUIDES",
    downloadsHeading: "Technical guides for homeowners and architects.",
    downloadsLead:
      "Choose a guide to request by email. Your email app will open with the guide name filled in.",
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
  // Ignore stale copies in older PocketBase records without rewriting the database.
  const cms = result as unknown as CmsData;
  const office = cms.footer_contact;
  const saved = remote.footer_contact as Partial<FooterContactCmsData> | undefined;
  const sameNumber = saved?.whatsappUrl?.replace(/^https?:\/\/wa\.me\//, "") === office.phone.replace(/\D/g, "");
  cms.footer_contact = {
    ...office,
    usePhoneForWhatsApp: saved?.usePhoneForWhatsApp ?? (saved?.whatsappUrl == null || sameNumber),
    whatsappUrl: saved?.usePhoneForWhatsApp == null && sameNumber ? "" : office.whatsappUrl,
  };
  const nav = cms.site_navigation;
  cms.site_navigation = {
    ...omitLegacy(nav, "menuEmail"),
    modalFootText: (nav.modalFootText || "").replace(/^[^\s@]+@[^\s@]+/, "{email}"),
  };
  const about = cms.about_page;
  cms.about_page = {
    ...about,
    hero: omitLegacy(about.hero, "phone1", "email"),
    closing: omitLegacy(about.closing, "phone"),
    manufacturing: {
      ...about.manufacturing,
      locations: about.manufacturing.locations.map(loc =>
        /^direct enquiries$/i.test(loc.title.trim()) && loc.copy.includes("@")
          ? { ...loc, sharedContact: true, copy: "" }
          : loc),
    },
  };
  cms.contact_page = omitLegacy(cms.contact_page, "phone", "email", "hours");
  cms.modular_kitchen_page = {
    ...cms.modular_kitchen_page,
    consultation: omitLegacy(cms.modular_kitchen_page.consultation, "phone", "email", "hours"),
  };
  return cms;
}

function omitLegacy<T extends object>(record: T, ...keys: string[]): T {
  const copy = { ...record };
  for (const key of keys) Reflect.deleteProperty(copy, key);
  return copy;
}

export function whatsappLink(office: FooterContactCmsData) {
  if (office.usePhoneForWhatsApp === false || (office.usePhoneForWhatsApp == null && office.whatsappUrl)) {
    return office.whatsappUrl?.trim() || "";
  }
  const number = office.phone.replace(/\D/g, "");
  return number ? `https://wa.me/${number}` : "";
}
