"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

      // 2. Crisp light reveals (triggered early at 90% viewport, no blur traps)
      gsap.from("[data-founder-item]", {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-founder-section]", start: "top 90%", once: true },
      });

      gsap.from("[data-pillar-item]", {
        opacity: 0,
        y: 14,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-pillars-block]", start: "top 90%", once: true },
      });

      gsap.from("[data-stage-cell]", {
        opacity: 0,
        y: 14,
        duration: 0.45,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-methodology-section]", start: "top 90%", once: true },
      });

      gsap.from("[data-collage-main], [data-collage-inset], [data-factories-copy]", {
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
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
            src="/images/projects/house-of-verandahs-cover.webp"
            alt=""
            className={styles.heroBgImg}
            data-hero-bg=""
          />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroGridLines} aria-hidden="true" />

        <div className={styles.heroMetaBar} data-hero-meta="">
          <span>KBP Interior Projects · Plan · Create · Deliver</span>
          <div className={styles.heroMetaLinks}>
            <a href="tel:+919898087683">+91 98980 87683</a>
            <a href="tel:+917802000567">+91 78020 00567</a>
            <a href="mailto:kbpinteriorprojects@gmail.com">
              kbpinteriorprojects@gmail.com
            </a>
          </div>
        </div>

        <div className={styles.heroCenter}>
          <div>
            <span className={styles.heroOverline}>
              <span className={styles.heroOverlineMark} aria-hidden="true" />
              KBP Interior Projects · Ahmedabad
            </span>
            <h1 className={styles.heroDisplay}>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  Crafted Since
                </span>
              </span>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  <em className={styles.heroYearItalic}>1971.</em>
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.heroRightCol} data-hero-copy="">
            <p className={styles.heroSummary}>
              A third-generation turnkey interior and exterior contracting
              practice executing residences, workplaces, hospitality venues,
              and retail flagships across India with factory precision.
            </p>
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
          {LEDGER_METRICS.map((item) => (
            <div key={item.label} className={styles.ledgerItem} data-ledger-item="">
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
          {PRACTICE_CHAPTERS.map((chap, idx) => (
            <img
              key={chap.tab}
              src={chap.src}
              alt={chap.alt}
              className={styles.legacyLayer}
              data-active={idx === activeChapter}
              loading="lazy"
            />
          ))}
        </div>

        <div className={styles.legacyContentCol}>
          <div className={styles.legacyHeaderRow}>
            <span className={styles.chapterTag}>Our Heritage &amp; Evolution</span>
            <div className={styles.legacyTabs} role="tablist" aria-label="Legacy chapters">
              {PRACTICE_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.tab}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeChapter}
                  className={styles.legacyTabBtn}
                  data-active={idx === activeChapter}
                  onClick={() => setActiveChapter(idx)}
                >
                  {chap.tab}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.legacyStageBody}>
            {PRACTICE_CHAPTERS.map((chap, idx) => (
              <article
                key={chap.tab}
                className={styles.legacyAct}
                data-active={idx === activeChapter}
                aria-hidden={idx !== activeChapter}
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
                {PRACTICE_CHAPTERS[activeChapter]?.stat}
              </span>
              <p className={styles.detailCopy}>
                {PRACTICE_CHAPTERS[activeChapter]?.statDesc}
              </p>
            </div>
            <span className={styles.legacyCounter}>
              0{activeChapter + 1} / 0{PRACTICE_CHAPTERS.length}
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
                src="/images/projects/rubamin-hq-cover.webp"
                alt="Architectural craftsmanship and studio execution under Jigneshbhai K. Panchal"
                loading="lazy"
              />
            </div>
            <div className={styles.founderCaption}>
              <span>Jigneshbhai K. Panchal</span>
              <span>Shilaj Workshop · Ahmedabad</span>
            </div>
          </div>

          <div className={styles.founderContent} data-founder-item="">
            <span className={styles.chapterTag}>Leadership &amp; Ethos</span>
            <div>
              <h2 className={styles.founderName}>Jigneshbhai K. Panchal</h2>
              <p className={styles.founderRole}>
                Principal &amp; Managing Director · Second-Generation Master
                Craftsman
              </p>
            </div>

            <p className={styles.founderBio}>
              Stepping into the workshop in the early nineties, Jigneshbhai
              transformed KBP from a boutique carpentry practice into a
              pan-India turnkey execution house—uniting multi-factory millwork
              capacity with single-point site engineering.
            </p>

            <blockquote className={styles.founderQuote}>
              <p>
                &ldquo;A vision is only a promise; true craft is proven
                at the joint, the tolerance, and the day the client walks in on
                schedule.&rdquo;
              </p>
            </blockquote>
          </div>
        </div>

        <div className={styles.pillarsBlock} data-pillars-block="">
          <span className={styles.chapterTag}>Core Operating Pillars</span>
          <div className={styles.pillarRule} />
          {LEADERSHIP_PILLARS.map((pillar) => (
            <div key={pillar.title}>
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
            <span className={styles.chapterTag}>7 Core Sectors Served</span>
            <h2 id="sectors-heading" className={styles.sectorsHeading}>
              Across typologies and scales.
            </h2>
          </div>
          <Link href="/projects" className={styles.linkUnderlineDark}>
            Explore Portfolio ↗
          </Link>
        </div>

        <div className={styles.sectorsGrid}>
          {SECTOR_CARDS.map((card) => (
            <Link
              key={card.id}
              href={`/projects?sector=${card.sector}#archive`}
              className={styles.sectorCard}
            >
              <img
                src={card.image}
                alt={card.alt}
                className={styles.sectorCardImg}
                loading="lazy"
                decoding="async"
              />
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
            <span className={styles.chapterTag}>Delivery Methodology</span>
            <h2 className={styles.pillarsHeading}>Six stages to handover.</h2>
          </div>
          <p className={styles.methodologyIntro}>
            Every turnkey project follows a disciplined six-stage governance
            protocol from initial design analysis and planning to ready-to-occupy handover.
          </p>
        </div>

        <div className={styles.stagesGrid}>
          {DELIVERY_STAGES.map((stage) => (
            <article
              key={stage.num}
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
                src="/images/departments/mep-dining-hall.webp"
                alt="KBP Shilaj flagship architectural woodworking facility"
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
            <figure className={styles.collageInset} data-collage-inset="">
              <img
                src="/images/departments/millwork-bedroom-joinery.webp"
                alt="Precision millwork finishing and turnkey installation"
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
          </div>

          <div data-factories-copy="">
            <span className={styles.chapterTag}>In-House Manufacturing</span>
            <h2 className={styles.factoriesTitle}>Two Ahmedabad Factories.</h2>
            <p className={styles.factoriesCopy}>
              Our Shilaj flagship workshop and Gota Meldi Estate unit run
              parallel off-site fabrication alongside on-site civil and MEP
              works—protecting tolerance, finish consistency, and handover
              schedules.
            </p>
            <p className={styles.factoriesCopy}>
              Equipped with imported edge-banders, calibrated panel saws, and
              centralized dust-extracted finishing bays, every wardrobe, acoustic
              wall panel, and reception desk is dry-fitted before dispatch.
            </p>

            <div className={styles.specLedger}>
              {FACTORY_SPECS.map((spec) => (
                <div key={spec.key} className={styles.specRow}>
                  <span className={styles.specKey}>{spec.key}</span>
                  <span className={styles.specVal}>{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.locationsGrid} aria-label="Offices and factory addresses">
          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>Head Office (Ahmedabad)</h3>
            <p className={styles.locationCopy}>
              Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd,
              Thaltej, Ahmedabad — 380058
            </p>
          </div>
          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>KBP Modular Kitchens</h3>
            <p className={styles.locationCopy}>
              Architectural Kitchen Systems &amp; Bespoke Millwork Studio ·
              Shilaj Circle, Ahmedabad
            </p>
          </div>
          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>Manufacturing Units</h3>
            <p className={styles.locationCopy}>
              Unit 01: Near Suramya-7 Road, Shilaj Village · Unit 02: 1137/4
              Meldi Estate, Gota, Ahmedabad
            </p>
          </div>
          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>Direct Inquiries</h3>
            <p className={styles.locationCopy}>
              {/* TODO: Migrate to a custom domain email & replace dummy phone placeholder */}
              kbpinteriorprojects@gmail.com · +91 98250 00000 · Monday to Saturday,
              10:00 AM — 7:00 PM
            </p>
          </div>
        </div>

        <div className={styles.closingBand}>
          <h2 className={styles.closingTitle}>
            Let&apos;s shape your next enduring space.
          </h2>
          <div className={styles.heroActionRow}>
            <button
              type="button"
              className={styles.linkUnderline}
              onClick={() => openEnquiry("turnkey")}
            >
              Start a Turnkey Brief ↗
            </button>
            <a href="tel:+919825000000" className={styles.linkUnderline}>
              Call +91 98250 00000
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
