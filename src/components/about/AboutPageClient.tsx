"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { InfiniteLogoCarousel } from "@/components/sections/InfiniteLogoCarousel";
import styles from "./AboutPage.module.css";

gsap.registerPlugin(ScrollTrigger);

const LEDGER_METRICS = [
  { num: "1971.", label: "55+ Years Heritage · Fine Carpentry" },
  { num: "1.4M+", label: "Sq. Ft. Executed Pan-India" },
  { num: "200+", label: "In-House Craftsmen & Engineers" },
  { num: "02", label: "Dedicated Ahmedabad Factories" },
];

const PRACTICE_CHAPTERS = [
  {
    src: "/images/departments/millwork-timber-living.webp",
    alt: "Fine woodworking and custom architectural joinery craftsmanship in Ahmedabad",
    tab: "1971",
    kicker: "01 · The Foundation",
    title: "Bespoke Carpentry & Joinery.",
    copy: "KBP Interior Projects began in Ahmedabad as a workshop rooted in bespoke woodworking, architectural joinery, and precision furniture contracting. Grounded in hands-on discipline and material integrity, the practice became a trusted collaborator for discerning homeowners and architects.",
    stat: "55+ Yrs",
    statDesc: "Architectural woodworking & joinery heritage since 1971",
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
];

const LEADERSHIP_PILLARS = [
  {
    num: "01",
    title: "Direct Factory Craft",
    detail:
      "In-house fabrication across our Shilaj and Gota facilities paired with direct procurement preserves architectural material grades while eliminating unnecessary intermediaries.",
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
];

const DELIVERY_STAGES = [
  {
    num: "01",
    title: "Design Analysis & Planning",
    copy: "Architectural scope review, material specifications, and phased execution planning aligned with approved drawings.",
  },
  {
    num: "02",
    title: "Site Coordination & Submittals",
    copy: "Reviewing architect-issued plans, aligning MEP rough-in points, and preparing factory production specs prior to cutting.",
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
];

const SECTOR_CARDS = [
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
];

const FACTORY_SPECS = [
  {
    key: "Unit 01 · Shilaj Flagship (5,500 Sq. Ft.)",
    val: "Bespoke millwork, veneer matching, fine finishing & mock-up assembly near Suramya-7 Road, Shilaj Village",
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
    val: "Factory millwork runs simultaneously with on-site civil and MEP works to compress handover timelines",
  },
];

export function AboutPageClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const { openEnquiry } = useHpad();
  const { cms } = useCms();
  const about = cms.about_page;
  const chapters = about.chapters.length > 0 ? about.chapters : PRACTICE_CHAPTERS;
  const safeChapter = Math.min(activeChapter, chapters.length - 1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    if (reduced || isMobile) return;

    const ctx = gsap.context(() => {
      // 1. Clean Hero Entrance (no sluggish blur filters below the fold)
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-bg]",
        { scale: 1.04 },
        { scale: 1, duration: 1.1 }
      )
        .from(
          "[data-hero-meta]",
          { opacity: 0, y: 12, duration: 0.5 },
          "-=0.85"
        )
        .from(
          "[data-mask-line]",
          { opacity: 0, y: 18, duration: 0.7, stagger: 0.08 },
          "-=0.7"
        )
        .from(
          "[data-hero-copy]",
          { opacity: 0, y: 14, duration: 0.55 },
          "-=0.5"
        )
        .from(
          "[data-ledger-item]",
          { opacity: 0, y: 12, duration: 0.5, stagger: 0.05 },
          "-=0.4"
        );

      // 2. Crisp light reveals (clearProps ensures dynamically added items stay visible)
      gsap.from("[data-founder-item]", {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: "[data-founder-section]", start: "top 90%", once: true },
      });

      gsap.from("[data-pillar-item]", {
        opacity: 0,
        y: 14,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: "[data-pillars-block]", start: "top 90%", once: true },
      });

      gsap.from("[data-stage-cell]", {
        opacity: 0,
        y: 14,
        duration: 0.45,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: "[data-methodology-section]", start: "top 90%", once: true },
      });

      gsap.from("[data-collage-main], [data-collage-inset], [data-factories-copy]", {
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: "[data-factories-section]", start: "top 90%", once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />

      {/* 1. FULL-BLEED ARCHITECTURAL HERO */}
      <section
        className={styles.hero}
        data-theme="night"
        data-studio="design"
        data-hero-section=""
      >
        <div className={styles.heroBackdrop} aria-hidden="true">
          <img
            src={about.hero.image}
            alt=""
            className={styles.heroBgImg}
            data-hero-bg=""
          />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroGridLines} aria-hidden="true" />

        <div className={styles.heroMetaBar} data-hero-meta="">
          <span>{about.hero.metaLeft}</span>
          <div className={styles.heroMetaLinks}>
            <a href={`tel:${about.hero.phone1.replace(/[^+\d]/g, "")}`}>{about.hero.phone1}</a>
            <a href={`tel:${about.hero.phone2.replace(/[^+\d]/g, "")}`}>{about.hero.phone2}</a>
            <a href={`mailto:${about.hero.email}`}>{about.hero.email}</a>
          </div>
        </div>

        <div className={styles.heroCenter}>
          <div>
            <span className={styles.heroOverline}>
              <span className={styles.heroOverlineMark} aria-hidden="true" />
              {about.hero.overline}
            </span>
            <h1 className={styles.heroDisplay}>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  {about.hero.headlineLine1}
                </span>
              </span>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  <em className={styles.heroYearItalic}>{about.hero.headlineLine2}</em>
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.heroRightCol} data-hero-copy="">
            <p className={styles.heroSummary}>{about.hero.summary}</p>
            <div className={styles.heroActionRow}>
              <button
                type="button"
                className={styles.linkUnderline}
                onClick={() => openEnquiry("turnkey")}
              >
                Schedule Consultation ↗
              </button>
              <Link href="/projects" className={styles.linkUnderline}>
                View Projects
              </Link>
              <Link href="/" className={styles.linkUnderline}>
                Return Home
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.ledgerStrip} aria-label="Practice metrics">
          {(about.hero.metrics || LEDGER_METRICS).map((item, idx) => (
            <div key={`${item.label}-${idx}`} className={styles.ledgerItem} data-ledger-item="">
              <span className={styles.ledgerNum}>{item.num}</span>
              <span className={styles.ledgerKey}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 100SVH FULL-HEIGHT 3-ACT PINNED LEGACY STAGE */}
      <section
        className={styles.legacy}
        data-theme="paper"
        data-studio="design"
        data-legacy-section=""
      >
        <div className={styles.legacyMediaCol}>
          {chapters.map((chap, idx) =>
            chap.src ? (
              <img
                key={`${chap.tab}-${idx}`}
                src={chap.src}
                alt={chap.alt}
                className={styles.legacyLayer}
                data-active={idx === safeChapter}
                loading="lazy"
              />
            ) : null
          )}
        </div>

        <div className={styles.legacyContentCol}>
          <div className={styles.legacyHeaderRow}>
            <span className={styles.chapterTag}>{about.heritageTag}</span>
            <div className={styles.legacyTabs} role="tablist" aria-label="Legacy chapters">
              {chapters.map((chap, idx) => (
                <button
                  key={`${chap.tab}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeChapter}
                  className={styles.legacyTabBtn}
                  data-active={idx === safeChapter}
                  onClick={() => setActiveChapter(idx)}
                >
                  {chap.tab}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.legacyStageBody}>
            {chapters.map((chap, idx) => (
              <article
                key={`${chap.tab}-${idx}`}
                className={styles.legacyAct}
                data-active={idx === safeChapter}
                aria-hidden={idx !== safeChapter}
              >
                <span className={styles.legacyActKicker}>{chap.kicker}</span>
                <h2 className={styles.legacyActTitle}>{chap.title}</h2>
                <p className={styles.legacyActCopy}>{chap.copy}</p>
              </article>
            ))}
          </div>

          <div className={styles.legacyActFooter}>
            <div className={styles.legacyStatGroup}>
              <span className={styles.detailFigure}>
                {chapters[safeChapter]?.stat}
              </span>
              <p className={styles.detailCopy}>
                {chapters[safeChapter]?.statDesc}
              </p>
            </div>
            <span className={styles.legacyCounter}>
              {String(safeChapter + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      {/* 3. FOUNDER & LEADERSHIP PROFILE */}
      <section
        className={styles.founderSection}
        id="founder"
        data-theme="night"
        data-studio="design"
        data-founder-section=""
      >
        <div className={styles.founderGrid}>
          <div className={styles.founderPortraitWrap} data-founder-item="">
            <div className={styles.founderPortraitFrame}>
              <img
                src={about.founder.image}
                alt={about.founder.imageAlt}
                loading="lazy"
              />
            </div>
            <div className={styles.founderCaption}>
              <span>{about.founder.captionLeft}</span>
              <span>{about.founder.captionRight}</span>
            </div>
          </div>

          <div className={styles.founderContent} data-founder-item="">
            <span className={styles.chapterTag}>{about.founder.sectionTag}</span>
            <div>
              <h2 className={styles.founderName}>{about.founder.name}</h2>
              <p className={styles.founderRole}>{about.founder.role}</p>
            </div>

            <p className={styles.founderBio}>{about.founder.bio}</p>

            <blockquote className={styles.founderQuote}>
              <p>&ldquo;{about.founder.quote}&rdquo;</p>
            </blockquote>
          </div>
        </div>

        <div className={styles.pillarsBlock} data-pillars-block="">
          <span className={styles.chapterTag}>{about.founder.pillarsTag}</span>
          <div className={styles.pillarRule} />
          {(about.founder.pillars || LEADERSHIP_PILLARS).map((pillar, idx) => (
            <div key={`${pillar.title}-${idx}`}>
              <div className={styles.pillarItem} data-pillar-item="">
                <span className={styles.pillarIndex}>{pillar.num}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDetail}>{pillar.detail}</p>
              </div>
              <div className={styles.pillarRule} />
            </div>
          ))}
        </div>
      </section>

      {/* 5. 7 CORE SECTORS SERVED — SCANNABLE EDITORIAL GRID (NO SCROLL HIJACK) */}
      <section
        className={styles.sectorsSection}
        id="sectors"
        data-theme="night"
        data-studio="design"
        data-chapter="sectors"
        aria-labelledby="sectors-heading"
      >
        <div className={styles.sectorsHead}>
          <div>
            <span className={styles.chapterTag}>{about.sectorsSection.tag}</span>
            <h2 id="sectors-heading" className={styles.sectorsHeading}>
              {about.sectorsSection.heading}
            </h2>
          </div>
          <Link href="/projects" className={styles.linkUnderlineDark}>
            {about.sectorsSection.ctaLabel}
          </Link>
        </div>

        <div className={styles.sectorsGrid}>
          {(about.sectorsSection.cards || SECTOR_CARDS).map((card, idx) => (
            <Link
              key={`${card.id}-${idx}`}
              href={`/projects?sector=${card.sector}#archive`}
              className={styles.sectorCard}
            >
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.alt}
                  className={styles.sectorCardImg}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
              <div className={styles.sectorCardScrim} aria-hidden="true" />
              <div className={styles.sectorCardBody}>
                <span className={styles.sectorCardCode}>{card.code}</span>
                <h3 className={styles.sectorCardTitle}>{card.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. SIX-STAGE TURNKEY DELIVERY METHODOLOGY */}
      <section
        className={styles.methodology}
        id="methodology"
        data-theme="paper"
        data-studio="design"
        data-methodology-section=""
      >
        <div className={styles.methodologyHead}>
          <div>
            <span className={styles.chapterTag}>{about.methodology.tag}</span>
            <h2 className={styles.pillarsHeading}>{about.methodology.heading}</h2>
          </div>
          <p className={styles.methodologyIntro}>{about.methodology.intro}</p>
        </div>

        <div className={styles.stagesGrid}>
          {(about.methodology.stages || DELIVERY_STAGES).map((stage, idx) => (
            <article
              key={`${stage.num}-${idx}`}
              className={styles.stageCell}
              data-stage-cell=""
            >
              <span className={styles.stageNum}>{stage.num}</span>
              <h3 className={styles.stageTitle}>{stage.title}</h3>
              <p className={styles.stageCopy}>{stage.copy}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 6.5 TRUSTED COMPANIES — INFINITE LOGO CAROUSEL */}
      <InfiniteLogoCarousel />

      {/* 7. TWO DEDICATED IN-HOUSE FACTORIES + LOCATIONS DIRECTORY */}
      <section
        className={styles.factories}
        id="factories"
        data-theme="night"
        data-studio="construction"
        data-factories-section=""
      >
        <div className={styles.factoriesGrid}>
          <div className={styles.collageWrap}>
            <figure className={styles.collageMain} data-collage-main="">
              <img
                src={about.manufacturing.imageMain}
                alt={about.manufacturing.imageMainAlt}
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
            <figure className={styles.collageInset} data-collage-inset="">
              <img
                src={about.manufacturing.imageInset}
                alt={about.manufacturing.imageInsetAlt}
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
          </div>

          <div data-factories-copy="">
            <span className={styles.chapterTag}>{about.manufacturing.tag}</span>
            <h2 className={styles.factoriesTitle}>{about.manufacturing.heading}</h2>
            <p className={styles.factoriesCopy}>{about.manufacturing.paragraph1}</p>
            <p className={styles.factoriesCopy}>{about.manufacturing.paragraph2}</p>

            <div className={styles.specLedger}>
              {(about.manufacturing.specs || FACTORY_SPECS).map((spec, idx) => (
                <div key={`${spec.key}-${idx}`} className={styles.specRow}>
                  <span className={styles.specKey}>{spec.key}</span>
                  <span className={styles.specVal}>{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.locationsGrid} aria-label="Offices and factory addresses">
          {about.manufacturing.locations.map((loc, idx) => (
            <div key={`${loc.title}-${idx}`} className={styles.locationCol}>
              <h3 className={styles.locationTitle}>{loc.title}</h3>
              <p className={styles.locationCopy}>{loc.copy}</p>
            </div>
          ))}
        </div>

        <div className={styles.closingBand}>
          <h2 className={styles.closingTitle}>{about.closing.title}</h2>
          <div className={styles.heroActionRow}>
            <button
              type="button"
              className={styles.linkUnderline}
              onClick={() => openEnquiry("turnkey")}
            >
              {about.closing.ctaLabel}
            </button>
            <a
              href={`tel:${about.closing.phone.replace(/[^+\d]/g, "")}`}
              className={styles.linkUnderline}
            >
              Call {about.closing.phone}
            </a>
            <Link href="/projects" className={styles.linkUnderline}>
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
