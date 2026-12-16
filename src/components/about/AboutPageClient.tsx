"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHpad } from "@/components/providers/HpadProvider";
import {
  CurvedShowcase,
  type CurvedShowcaseItem,
} from "@/components/sections/CurvedShowcase";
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
    src: "/assets/img/learn-studio-1600.webp",
    alt: "Fine woodworking and studio craftsmanship in Ahmedabad",
    tab: "1971",
    kicker: "01 · The Foundation",
    title: "Fine Carpentry & Furniture Contracting.",
    copy: "KBP Interior Projects began in Ahmedabad with a dedicated focus on bespoke woodworking, architectural joinery, and precision furniture contracting. Built on hands-on workshop discipline and enduring material integrity, the practice became a trusted partner for discerning homeowners and local architects.",
    stat: "55+ Yrs",
    statDesc: "Architectural woodworking & joinery discipline since 1971",
  },
  {
    src: "/assets/img/sty-materials-1080.webp",
    alt: "Full-spectrum interior and exterior contracting execution",
    tab: "2015",
    kicker: "02 · Turnkey Expansion",
    title: "Full-Spectrum Interior & Exterior Contracting.",
    copy: "Recognizing the growing demand for single-point accountability on complex commercial and residential sites, KBP expanded into comprehensive turnkey execution—integrating civil works, MEP (Mechanical, Electrical, and Plumbing), architectural millwork, and surface finishing under one roof.",
    stat: "1.4M+",
    statDesc: "Square feet delivered across Pan-India turnkey commissions",
  },
  {
    src: "/assets/img/vis-photo-3d-1080.webp",
    alt: "Pan-India turnkey delivery and HAFELE X KBP showroom",
    tab: "Today",
    kicker: "03 · Pan-India Scale",
    title: "Pan-India Delivery & HAFELE × KBP.",
    copy: "Operating across Ahmedabad, Gujarat, and major cities nationwide with 125–200 craftsmen, engineers, and senior design specialists, KBP delivers landmark spaces—complemented by two in-house factories and our dedicated HAFELE × KBP architectural hardware and modular kitchen studio at Shilaj Circle.",
    stat: "200+",
    statDesc: "In-house specialists plus Shilaj Circle Experience Center",
  },
];

const LEADERSHIP_PILLARS = [
  {
    num: "01",
    title: "Direct Factory Value",
    detail:
      "In-house manufacturing across our Shilaj and Gota units plus direct wholesale sourcing of major components eliminate middleman markups without compromising material grade.",
  },
  {
    num: "02",
    title: "Senior-Led Accountability",
    detail:
      "Clear accountability lines uniting Project Operation, Design, Finance, Purchase, Logistics, Factory, and On-Site supervision teams.",
  },
  {
    num: "03",
    title: "Proactive Site Resolution",
    detail:
      "Decades of greenfield and remodeling execution across complex commercial and clinical sites equip our supervisors to resolve site challenges ahead of schedule.",
  },
];

const KITCHEN_SYSTEMS = [
  "L-Shaped Kitchens",
  "U-Shaped Kitchens",
  "Parallel / Galley",
  "Straight Line",
  "Island Kitchens",
  "Peninsula Layouts",
];

const DELIVERY_STAGES = [
  {
    num: "01",
    title: "BOQ Approval",
    copy: "Detailed itemised Bill of Quantities aligned with architectural project scope, material specifications, and transparent budget targets.",
  },
  {
    num: "02",
    title: "Design Preparation",
    copy: "Working drawings, technical MEP layouts, and detailed shop drawings prepared in close collaboration with lead architects.",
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
    copy: "Multi-point quality audit, thorough snag closure, deep cleaning, and ready-to-occupy key handover strictly on schedule.",
  },
];

const SECTOR_CARDS: CurvedShowcaseItem[] = [
  {
    id: "luxury-residences",
    name: "Luxury Residences & Penthouses",
    code: "01",
    image: "/assets/img/in-tree-court-living-1080.webp",
    alt: "Luxury Residences & Penthouses",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "corporate-hq",
    name: "Corporate HQs & Branch Networks",
    code: "02",
    image: "/assets/img/ar-longview-1080.webp",
    alt: "Corporate Headquarters & Branch Networks",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "pharma-rd",
    name: "Pharmaceutical & R&D Campuses",
    code: "03",
    image: "/assets/img/mod-elevated-1080.webp",
    alt: "Pharmaceutical & R&D Campuses",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "resorts-cafes-lounges",
    name: "Hotels, Resorts, Cafés & Lounges",
    code: "04",
    image: "/assets/img/st-pond-dining-1080.webp",
    alt: "Hotels, Resorts, Cafés & Lounges",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "hospitals-healthcare",
    name: "Hospitals & Healthcare Centres",
    code: "05",
    image: "/assets/img/in-sun-hall-1080.webp",
    alt: "Hospitals & Healthcare Centres",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "malls-retail-clubs",
    name: "Malls, Retail Flagships & Club Houses",
    code: "06",
    image: "/assets/img/la-pavilion-court-1080.webp",
    alt: "Malls, Retail Flagships & Club Houses",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "universities-education",
    name: "Universities & Educational Institutions",
    code: "07",
    image: "/assets/img/zen-wedding-1080.webp",
    alt: "Universities & Educational Institutions",
    width: 1080,
    height: 1350,
    fx: 0.5,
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
  const legacyStRef = useRef<ScrollTrigger | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const { openEnquiry } = useHpad();

  const jumpToChapter = (idx: number) => {
    setActiveChapter(idx);
    const st = legacyStRef.current;
    if (!st) return;
    const progress = (idx + 0.15) / PRACTICE_CHAPTERS.length;
    const y = Math.round(st.start + (st.end - st.start) * progress);
    const lenis = (window as unknown as {
      __lenis?: { scrollTo: (y: number, o: object) => void };
    }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // 1. Full-Bleed Architectural Hero Blur-to-Sharp Entrance
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-bg]",
        { filter: "blur(14px) saturate(0.84) contrast(1.06) brightness(0.68)", scale: 1.05 },
        { filter: "blur(0px) saturate(0.84) contrast(1.06) brightness(0.68)", scale: 1, duration: 1.25 }
      )
        .from(
          "[data-hero-meta]",
          { filter: "blur(8px)", opacity: 0, duration: 0.6 },
          "-=0.95"
        )
        .from(
          "[data-mask-line]",
          { filter: "blur(14px)", opacity: 0, duration: 0.9, stagger: 0.12 },
          "-=0.8"
        )
        .from(
          "[data-hero-copy]",
          { filter: "blur(10px)", opacity: 0, duration: 0.7 },
          "-=0.6"
        )
        .from(
          "[data-ledger-item]",
          { filter: "blur(10px)", opacity: 0, duration: 0.65, stagger: 0.07 },
          "-=0.45"
        );

      // 2. Desktop-only 100svh Full-Height Pinned 3-Act Legacy Stage
      const mm = gsap.matchMedia();
      mm.add("(min-width: 961px)", () => {
        const legacyEl = root.querySelector<HTMLElement>("[data-legacy-section]");
        if (!legacyEl) return;
        const st = ScrollTrigger.create({
          trigger: legacyEl,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.0)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              PRACTICE_CHAPTERS.length - 1,
              Math.floor(self.progress * PRACTICE_CHAPTERS.length)
            );
            setActiveChapter(idx);
          },
        });
        legacyStRef.current = st;
        return () => {
          legacyStRef.current = null;
          st.kill();
        };
      });

      // 3. Founder profile reveal (with separate pillars reveal below)
      gsap.from("[data-founder-item]", {
        filter: "blur(12px)",
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: { trigger: "[data-founder-section]", start: "top 82%", once: true },
      });

      gsap.from("[data-pillar-item]", {
        filter: "blur(12px)",
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: { trigger: "[data-pillars-block]", start: "top 84%", once: true },
      });

      // 4. HAFELE X KBP focus-blur reveal
      gsap.from("[data-hafele-item]", {
        filter: "blur(12px)",
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: { trigger: "[data-hafele-section]", start: "top 82%", once: true },
      });

      // 5. Six-stage turnkey workflow reveal
      gsap.from("[data-stage-cell]", {
        filter: "blur(12px)",
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: { trigger: "[data-methodology-section]", start: "top 82%", once: true },
      });

      // 6. Factories focus-blur reveal
      gsap.from("[data-collage-main], [data-collage-inset], [data-factories-copy]", {
        filter: "blur(14px)",
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: { trigger: "[data-factories-section]", start: "top 82%", once: true },
      });
    }, root);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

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
            src="/assets/img/work-house-of-verandahs-1080.webp"
            alt=""
            className={styles.heroBgImg}
            data-hero-bg=""
          />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroGridLines} aria-hidden="true" />

        <div className={styles.heroMetaBar} data-hero-meta="">
          <span>KBP Interior Projects · Design · Create · Deliver</span>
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
              Ahmedabad, Gujarat · Pan-India Turnkey Execution
            </span>
            <h1 className={styles.heroDisplay}>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  Built on Precision.
                </span>
              </span>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  Trusted Since <em className={styles.heroYearItalic}>1971.</em>
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.heroRightCol} data-hero-copy="">
            <p className={styles.heroSummary}>
              Single-source turnkey interior execution from Ahmedabad to across
              India. Collaborating with leading architects, design studios, and
              corporate consultants, we unite five decades of fine woodworking
              heritage with modern German panel-processing machinery and
              disciplined on-site engineering.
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
                  onClick={() => jumpToChapter(idx)}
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
                src="/assets/img/learn-studio-1080.webp"
                alt="Architectural joinery craft and workshop floor at KBP Interior Projects"
                loading="lazy"
              />
            </div>
            <div className={styles.founderCaption}>
              <span>Kishor B. Pawar</span>
              <span>Shilaj Workshop · Ahmedabad</span>
            </div>
          </div>

          <div className={styles.founderContent} data-founder-item="">
            <span className={styles.chapterTag}>About the Founder</span>
            <div>
              <h2 className={styles.founderName}>Kishor B. Pawar</h2>
              <p className={styles.founderRole}>Founder &amp; Managing Director</p>
            </div>

            <p className={styles.founderBio}>
              Leading KBP Interior Projects with a deep-rooted background in
              architectural woodworking and turnkey site management, Kishor B.
              Pawar has steered the company&apos;s evolution from a specialized
              carpentry practice into a multi-disciplinary execution powerhouse.
            </p>

            <p className={styles.founderBio}>
              Working directly alongside India&apos;s foremost architectural practices
              and corporate leaders, his leadership philosophy centers on
              technical transparency, factory-level precision, and proactive site
              problem-solving—bridging traditional joinery craftsmanship with
              imported German panel-processing machinery and precision architectural
              hardware.
            </p>

            <blockquote className={styles.founderQuote}>
              <p>
                &ldquo;Great design only succeeds in the execution. Our role is to
                take the weight of complex coordination off the architect and
                client—delivering spaces where every joint, finish, and mechanism
                performs effortlessly for decades.&rdquo;
              </p>
            </blockquote>
          </div>
        </div>

        <div className={styles.pillarsBlock} data-pillars-block="">
          <span className={styles.chapterTag}>Leadership Pillars</span>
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

      {/* 4. HAFELE X KBP EXPERIENCE CENTER */}
      <section
        className={styles.hafele}
        id="hafele-showroom"
        data-theme="paper"
        data-studio="design"
        data-hafele-section=""
      >
        <div className={styles.hafeleGrid}>
          <div data-hafele-item="">
            <div className={styles.hafeleWordmark}>
              <span className={styles.hafeleBrandRed}>HAFELE</span>
              <span>×</span>
              <span>KBP INTERIORS</span>
            </div>

            <h2 className={styles.hafeleTitle}>
              Architectural Hardware &amp; Modular Kitchen Experience Center
            </h2>

            <p className={styles.hafeleCopy}>
              Through <strong>HAFELE BY KBP INTERIORS</strong> at Swati Clover,
              Shilaj Circle, we unite our in-house manufacturing precision with
              world-renowned German and Japanese architectural hardware
              ecosystems—including <strong>Häfele, Blum, and Sugatsune</strong>.
            </p>

            <p className={styles.hafeleCopy}>
              Architects, interior designers, and homeowners can test full-scale
              functional modular kitchens, wardrobe sliding systems, concealed
              hinges, and architectural lighting mock-ups before production begins.
            </p>

            <ul className={styles.kitchenMatrix} aria-label="Custom modular kitchen systems">
              {KITCHEN_SYSTEMS.map((layout) => (
                <li key={layout}>{layout}</li>
              ))}
            </ul>

            <p className={styles.hafeleAddress}>
              Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd,
              Thaltej, Ahmedabad — 380058
            </p>
            <button
              type="button"
              className={styles.linkUnderline}
              onClick={() =>
                openEnquiry(
                  "visit",
                  "studio",
                  "Custom Carpentry & Millwork",
                  "HAFELE X KBP Experience Center Visit"
                )
              }
            >
              Book a Showroom Visit ↗
            </button>
          </div>

          <div className={styles.hafeleMedia} data-hafele-item="">
            <img
              src="/assets/img/dept3-styling-1080.webp"
              alt="HAFELE X KBP Interiors architectural hardware and bespoke kitchen styling"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 5. 7 CORE SECTORS SERVED — OUTWARD-CURVED WEBGL CAROUSEL */}
      <CurvedShowcase
        items={SECTOR_CARDS}
        label="7 Core Sectors Served"
        sectionId="sectors"
        chapter="sectors"
        bed="play"
        curvature="outward"
        ctaLabel="Explore Executed Projects"
        ctaHref="/projects"
      />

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
            <span className={styles.chapterTag}>Execution Discipline</span>
            <h2 className={styles.pillarsHeading}>
              Structured Six-Stage Turnkey Delivery
            </h2>
          </div>
          <p className={styles.methodologyIntro}>
            Every project follows an auditable six-stage workflow designed to
            eliminate site ambiguity, lock in material quality, and guarantee
            on-schedule key handover.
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
                src="/assets/img/ar-house-of-the-sun-1080.webp"
                alt="KBP Shilaj 5,500 sq. ft. flagship architectural woodworking facility"
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
            <figure className={styles.collageInset} data-collage-inset="">
              <img
                src="/assets/img/ba2-after-1080.webp"
                alt="Precision millwork finishing and turnkey installation"
                width={1080}
                height={1350}
                loading="lazy"
              />
            </figure>
          </div>

          <div data-factories-copy="">
            <span className={styles.chapterTag}>Manufacturing Infrastructure</span>
            <h2 className={styles.factoriesTitle}>
              Two Dedicated In-House Factories in Ahmedabad
            </h2>
            <p className={styles.factoriesCopy}>
              Unlike conventional contractors who rely on fragmented third-party
              workshops, KBP controls raw material processing, millimeter-accurate
              joinery, and surface finishing across our 5,500 sq. ft. flagship
              facility at Shilaj and our bulk production unit at Gota Meldi
              Estate.
            </p>
            <p className={styles.factoriesCopy}>
              Equipped with imported Optimus multi-head boring machines,
              high-speed roller edge-banders, calibrated panel saws, and
              centralized dust-extracted lines, parallel off-site fabrication
              compresses on-site delivery timelines nationwide.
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
              24, Ground Floor, The Orchid Shopping Mall, Near Goberdhan Party
              Plot, Shilaj Road, Thaltej, Ahmedabad — 380059, Gujarat
            </p>
          </div>

          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>HAFELE × KBP Showroom</h3>
            <p className={styles.locationCopy}>
              Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd,
              Thaltej, Ahmedabad — 380058, Gujarat
            </p>
          </div>

          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>Manufacturing Units</h3>
            <p className={styles.locationCopy}>
              <strong>Unit 1 (Shilaj):</strong> Suramya-7 Road, Jogani Mata
              Mandir, Shilaj — 380058
              <br />
              <strong>Unit 2 (Gota):</strong> 1137/4, Meldi Estate, Nr. Rly.
              Crossing, Gota, Ahmedabad
            </p>
          </div>

          <div className={styles.locationCol}>
            <h3 className={styles.locationTitle}>Direct Inquiries</h3>
            <p className={styles.locationCopy}>
              Mobile / WhatsApp:{" "}
              <a href="tel:+919898087683" className={styles.locationLink}>
                +91 98980 87683
              </a>
              <br />
              Factory &amp; Projects:{" "}
              <a href="tel:+917802000567" className={styles.locationLink}>
                +91 78020 00567
              </a>
              <br />
              <a
                href="mailto:kbpinteriorprojects@gmail.com"
                className={styles.locationLink}
              >
                kbpinteriorprojects@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className={styles.closingBand}>
          <h2 className={styles.closingTitle}>
            Let&apos;s build your next landmark space.
          </h2>
          <div className={styles.heroActionRow}>
            <button
              type="button"
              className={styles.linkUnderline}
              onClick={() => openEnquiry("turnkey")}
            >
              Request BOQ / Consultation ↗
            </button>
            <a href="tel:+919898087683" className={styles.linkUnderline}>
              Call +91 98980 87683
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
