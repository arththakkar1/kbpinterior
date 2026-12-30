"use client";

import Image from "next/image";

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
  { num: "1971.", label: "55+ years in custom carpentry" },
  { num: "1.4M+", label: "Sq. ft. executed across India" },
  { num: "200+", label: "In-house craftsmen and engineers" },
  { num: "02", label: "Ahmedabad manufacturing units" },
];

const PRACTICE_CHAPTERS = [
  {
    src: "/images/departments/millwork-timber-living.webp",
    alt: "Custom carpentry and joinery workshop work in Ahmedabad",
    tab: "1971",
    kicker: "01 · Our beginning",
    title: "Custom carpentry and joinery.",
    copy: "KBP Interior Projects started in Ahmedabad as a workshop focused on custom carpentry, joinery, and furniture contracting. Careful workmanship and honest materials earned the trust of homeowners and project teams.",
    stat: "55+ Yrs",
    statDesc: "Carpentry and joinery experience since 1971",
  },
  {
    src: "/images/departments/design-analysis-materials.webp",
    alt: "Material samples prepared for turnkey interior and exterior contracting",
    tab: "2015",
    kicker: "02 · Full turnkey execution",
    title: "Complete interior and exterior contracting.",
    copy: "To give clients one responsible team on complex commercial and residential projects, KBP expanded into full turnkey execution — combining civil works, MEP (Mechanical, Electrical and Plumbing), custom joinery, factory-made furniture, and interior finishes.",
    stat: "1.4M+",
    statDesc: "Sq. ft. completed across India",
  },
  {
    src: "/images/projects/green-hills-cover.webp",
    alt: "Completed turnkey project and KBP Modular Kitchens division",
    tab: "Today",
    kicker: "03 · Present day",
    title: "Pan-India execution and modular kitchens.",
    copy: "Working across Ahmedabad, Gujarat, and major cities in India with 125–200 craftsmen, engineers, and site specialists, KBP executes projects supported by two manufacturing units and our KBP Modular Kitchens division.",
    stat: "200+",
    statDesc: "In-house team and two manufacturing units",
  },
];

const LEADERSHIP_PILLARS = [
  {
    num: "01",
    title: "In-house manufacturing",
    detail:
      "We make furniture and joinery in our Shilaj and Gota units and source materials directly. This keeps material quality consistent and avoids unnecessary middlemen.",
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
];

const DELIVERY_STAGES = [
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
];

const SECTOR_CARDS = [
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
];

const FACTORY_SPECS = [
  {
    key: "Unit 01 · Shilaj Flagship (5,500 Sq. Ft.)",
    val: "Custom joinery, veneer matching, fine finishing, and mock-up assembly near Suramya-7 Road, Shilaj Village",
  },
  {
    key: "Unit 02 · Gota Meldi Estate",
    val: "1137/4 Meldi Estate, Gota — bulk panel processing, Optimus multi-head boring, and pan-India commercial dispatch",
  },
  {
    key: "Imported woodworking lines",
    val: "High-speed roller edge-banders, calibrated panel saws, and centralised dust-extracted production bays",
  },
  {
    key: "Parallel factory production",
    val: "Factory production runs alongside on-site civil and MEP works to keep handover timelines short",
  },
];

export function AboutPageClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const { openEnquiry } = useHpad();
  const { cms } = useCms();
  const about = cms.about_page;
  const { founder } = about;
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
          <Image width={1600} height={1067} sizes="100vw" loading="eager" fetchPriority="high"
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
                Discuss your project ↗
              </button>
              <Link href="/projects" className={styles.linkUnderline}>
                View projects
              </Link>
              <Link href="/" className={styles.linkUnderline}>
                Home
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.ledgerStrip} aria-label="Company highlights">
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
              <Image width={1600} height={1067} sizes="(max-width: 767px) 100vw, 50vw"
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
        aria-labelledby="leadership-heading"
      >
        <div className={styles.founderGrid}>
          <div className={styles.founderContent} data-founder-item="">
            <h2 className={styles.leadershipHeading} id="leadership-heading">
              {founder.sectionTag}
            </h2>
            <div className={styles.generation}>
              <p className={styles.founderRole}>{founder.role}</p>
              <h3 className={styles.founderName}>{founder.name}</h3>
              <p className={styles.founderBio}>{founder.bio}</p>
            </div>
            <div className={styles.generation}>
              <p className={styles.founderRole}>{founder.successorRole}</p>
              <h3 className={styles.founderName}>
                {founder.successors[0]}{" "}
                <span className={styles.ampersand}>&amp;</span>{" "}
                <span className={styles.secondName}>{founder.successors[1]}</span>
              </h3>
              <p className={styles.founderBio}>{founder.successorBio}</p>
            </div>
          </div>
          {founder.image && (
            <figure className={styles.workshop} data-founder-item="">
              <div className={styles.workshopFrame}>
                <Image
                  fill
                  sizes="(max-width: 960px) 100vw, 44vw"
                  src={founder.image}
                  alt={founder.imageAlt}
                  loading="lazy"
                />
              </div>
              <figcaption className={styles.founderCaption}>
                <span>{founder.captionLeft}</span>
                <span>{founder.captionRight}</span>
              </figcaption>
            </figure>
          )}
        </div>

        <div className={styles.pillarsBlock} data-pillars-block="">
          <h2 className={styles.leadershipHeading}>{founder.pillarsTag}</h2>
          <div className={styles.pillarRule} />
          {(founder.pillars || LEADERSHIP_PILLARS).map((pillar, idx) => (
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
                <Image width={1600} height={1067} sizes="(max-width: 767px) 100vw, 50vw"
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
              <Image sizes="(max-width: 767px) 100vw, 50vw"
                src={about.manufacturing.imageMain}
                alt={about.manufacturing.imageMainAlt}
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
            <figure className={styles.collageInset} data-collage-inset="">
              <Image sizes="(max-width: 767px) 100vw, 50vw"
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
              Explore our projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
