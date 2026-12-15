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
  { num: "1971.", label: "Founded In" },
  { num: "1.4M+", label: "Sq. Ft. Delivered" },
  { num: "200+", label: "Craftsmen & Staff" },
  { num: "02×", label: "In-House Factories" },
];

const PRACTICE_CHAPTERS = [
  {
    src: "/assets/img/learn-studio-1600.webp",
    alt: "Fine woodworking and studio craftsmanship",
    tab: "1971",
    kicker: "01 · Ahmedabad Roots",
    title: "Fine Carpentry & Craftsmanship.",
    copy: "Founded in 1971 in Ahmedabad in fine carpentry and furniture contracting, KBP Interior Projects established a foundation of joinery discipline and enduring material quality.",
    stat: "55+ Yrs",
    statDesc: "Legacy of fine woodworking & contracting since 1971",
  },
  {
    src: "/assets/img/sty-materials-1080.webp",
    alt: "Full-spectrum material and interior execution",
    tab: "2015",
    kicker: "02 · Turnkey Expansion",
    title: "Full-Spectrum Execution.",
    copy: "Expanding in 2015 into full-spectrum interior and exterior contracting, we now collaborate with leading architects, design studios, and corporate consultants across Ahmedabad and Pan-India.",
    stat: "1.4M+",
    statDesc: "Square feet executed across commercial & residential sectors",
  },
  {
    src: "/assets/img/vis-photo-3d-1080.webp",
    alt: "Pan-India turnkey architectural delivery",
    tab: "Today",
    kicker: "03 · Single-Source Partner",
    title: "Precision Under One Roof.",
    copy: "Backed by an in-house team of 125 to 200 craftsmen, engineers, project managers, and senior design specialists, we combine architectural precision, direct factory production, and disciplined on-site supervision to deliver on schedule and on budget.",
    stat: "125–200",
    statDesc: "In-house craftsmen, engineers & senior design specialists",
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
    id: "resorts-cafes-lounges",
    name: "Resorts, Cafés & Lounges",
    code: "02",
    image: "/assets/img/st-pond-dining-1080.webp",
    alt: "Resorts, Cafés & Lounges",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "malls-retail-education",
    name: "Malls, Retail, Clubs & Education",
    code: "03",
    image: "/assets/img/la-pavilion-court-1080.webp",
    alt: "Malls, Retail Flagships, Club Houses & Educational Institutions",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "corporate-hq",
    name: "Corporate HQs & Branch Networks",
    code: "04",
    image: "/assets/img/ar-longview-1080.webp",
    alt: "Corporate Headquarters & Branch Networks",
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
    id: "hotels",
    name: "Hotels",
    code: "06",
    image: "/assets/img/zen-wedding-1080.webp",
    alt: "Hotels",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
  {
    id: "pharma-rd",
    name: "Pharmaceutical & R&D Campuses",
    code: "07",
    image: "/assets/img/mod-elevated-1080.webp",
    alt: "Pharmaceutical & R&D Campuses",
    width: 1080,
    height: 1350,
    fx: 0.5,
  },
];

const PILLARS = [
  {
    num: "01",
    title: "Direct Factory Value",
    detail:
      "In-house manufacturing and direct wholesale sourcing of major components ensure highly competitive pricing without compromising material grade.",
  },
  {
    num: "02",
    title: "Senior-Led Teams",
    detail:
      "Dedicated Project Operation, Design, Finance, Purchase, Logistics, Factory, and On-Site teams report through clear accountability lines.",
  },
  {
    num: "03",
    title: "Proven Problem-Solving",
    detail:
      "Decades of remodeling and greenfield turnkey execution across commercial and residential sites equip our supervisors to resolve complex site challenges proactively.",
  },
];

const FACTORY_SPECS = [
  {
    key: "Flagship Facility 01",
    val: "Shilaj, Ahmedabad — 5,500 sq. ft. precision woodworking & finishing facility",
  },
  {
    key: "Facility 02",
    val: "Gota Meldi Estate, Ahmedabad — bulk panel-processing & Pan-India dispatch unit",
  },
  {
    key: "Machinery & Lines",
    val: "Imported modern woodworking, multi-head boring machines, roller edge-banders & stacked timber lines",
  },
  {
    key: "Production Standard",
    val: "Bulk accuracy, rapid turnaround, eco-friendly dust-extracted manufacturing & pan-India logistics",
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

      // 2. 100svh Full-Height Pinned 3-Act Legacy Stage
      const legacyEl = root.querySelector<HTMLElement>("[data-legacy-section]");
      if (legacyEl) {
        legacyStRef.current = ScrollTrigger.create({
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
      }

      // 3. Pillars focus-blur reveal
      gsap.from("[data-pillar-item]", {
        filter: "blur(12px)",
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-pillars-section]", start: "top 75%", once: true },
      });

      // 4. Factories focus-blur reveal
      gsap.from("[data-collage-main], [data-collage-inset], [data-factories-copy]", {
        filter: "blur(14px)",
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-factories-section]", start: "top 75%", once: true },
      });
    }, root);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />

      {/* 1. Full-Bleed Atmospheric Architectural Hero */}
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
          <span>KBP Interior Projects · Ahmedabad, Gujarat · Pan-India</span>
          <div className={styles.heroMetaLinks}>
            <a href="tel:+919898087683">+91 98980 87683</a>
            <a href="mailto:kbpinteriorprojects@gmail.com">
              kbpinteriorprojects@gmail.com
            </a>
          </div>
        </div>

        <div className={styles.heroCenter}>
          <div>
            <span className={styles.heroOverline}>
              <span className={styles.heroOverlineMark} aria-hidden="true" />
              About the Practice
            </span>
            <h1 className={styles.heroDisplay}>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  Crafted
                </span>
              </span>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  Since <em className={styles.heroYearItalic}>1971.</em>
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.heroRightCol} data-hero-copy="">
            <p className={styles.heroSummary}>
              Single-source turnkey interior &amp; exterior contracting uniting
              architectural precision, two dedicated Ahmedabad factories, and an
              in-house workforce of 125–200 specialists.
            </p>
            <div className={styles.heroActionRow}>
              <button
                type="button"
                className={styles.linkUnderline}
                onClick={() => openEnquiry("turnkey")}
              >
                Start a Turnkey Brief ↗
              </button>
              <Link href="/" className={styles.linkUnderline}>
                Return to Home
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

      {/* 2. 100svh Full-Height 3-Act Pinned Our Legacy Stage */}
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
            <span className={styles.chapterTag}>Our Legacy</span>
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

      {/* 3. Sectors Executed Across India — Outward-Curved WebGL Carousel */}
      <CurvedShowcase
        items={SECTOR_CARDS}
        label="Sectors Executed Across India"
        sectionId="sectors"
        chapter="sectors"
        bed="play"
        curvature="outward"
        ctaLabel="Enquire for your sector"
        onCtaClick={() => openEnquiry("turnkey")}
        onItemSelect={(item) => openEnquiry("turnkey", "studio", "Turnkey", item.alt)}
      />

      {/* 4. Why Leading Clients & Architects Choose KBP */}
      <section
        className={styles.pillars}
        data-theme="paper"
        data-studio="design"
        data-pillars-section=""
      >
        <span className={styles.chapterTag}>
          Why Leading Clients &amp; Architects Choose KBP
        </span>
        <h2 className={styles.pillarsHeading}>
          Built on accountability, in-house production, and site mastery.
        </h2>

        <div className={styles.pillarRule} data-pillar-rule="" />
        {PILLARS.map((pillar) => (
          <div key={pillar.title}>
            <div className={styles.pillarItem} data-pillar-item="">
              <span className={styles.pillarIndex}>{pillar.num}</span>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDetail}>{pillar.detail}</p>
            </div>
            <div className={styles.pillarRule} data-pillar-rule="" />
          </div>
        ))}
      </section>

      {/* 5. Two Dedicated In-House Factories — Dual-Speed Parallax Spread */}
      <section
        className={styles.factories}
        data-theme="night"
        data-studio="construction"
        data-factories-section=""
      >
        <div className={styles.factoriesGrid}>
          <div className={styles.collageWrap}>
            <figure className={styles.collageMain} data-collage-main="">
              <img
                src="/assets/img/sty-materials-1080.webp"
                alt="KBP Shilaj 5,500 sq. ft. flagship woodworking factory"
                width={1080}
                height={1350}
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
            <span className={styles.chapterTag}>In-House Manufacturing</span>
            <h2 className={styles.factoriesTitle}>
              Two Dedicated In-House Factories in Ahmedabad
            </h2>
            <p className={styles.factoriesCopy}>
              KBP operates two dedicated manufacturing facilities in Ahmedabad — our
              5,500 sq. ft. flagship factory at Shilaj and our second facility at Gota
              Meldi Estate.
            </p>
            <p className={styles.factoriesCopy}>
              Equipped with imported modern woodworking, panel-processing, and finishing
              machinery, our factories unite multi-head boring machines, roller
              edge-banders, stacked timber boards, worktables, and industrial production
              lines to deliver bulk accuracy, rapid turnaround, eco-friendly
              dust-extracted production, and seamless pan-India dispatch.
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

        <div className={styles.closingBand}>
          <h2 className={styles.closingTitle}>
            Let&apos;s execute something enduring.
          </h2>
          <div className={styles.heroActionRow}>
            <button
              type="button"
              className={styles.linkUnderline}
              onClick={() => openEnquiry("turnkey")}
            >
              Enquire for Turnkey ↗
            </button>
            <a href="tel:+919898087683" className={styles.linkUnderline}>
              +91 98980 87683
            </a>
            <a
              href="mailto:kbpinteriorprojects@gmail.com"
              className={styles.linkUnderline}
            >
              kbpinteriorprojects@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
