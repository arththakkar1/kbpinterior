"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BEFORE_AFTER_PAIRS,
  PROJECTS_CATALOG,
  type ProjectRecord,
  type ProjectSectorId,
} from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { LayoutGrid } from "@/components/ui/layout-grid";
import { soundEngine } from "@/lib/sound-engine";
import styles from "./ProjectsPage.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SECTOR_TABS: { id: "all" | ProjectSectorId; label: string }[] = [
  { id: "all", label: "All Commissions" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "hospitality", label: "Hospitality" },
  { id: "retail", label: "Retail" },
];

const WIPER_LABELS = [
  "Hall · Marble & Plaster",
  "Salon · Timber & Drapery",
  "Suite · Bespoke Millwork",
];

const HERO_METRICS = [
  { num: "1.4M+", label: "Sq. Ft. Executed" },
  { num: "04", label: "Core Categories" },
  { num: "08", label: "Turnkey Disciplines" },
  { num: "1971.", label: "Ahmedabad & Pan-India" },
];

function getUnifiedSpanClass(total: number, idx: number): string {
  const isLastOdd = total % 2 === 1 && idx === total - 1;
  if (isLastOdd) return "md:col-span-3";
  const pairIdx = Math.floor(idx / 2);
  const isPairSecond = idx % 2 === 1;
  if (pairIdx % 2 === 0) {
    return isPairSecond ? "col-span-1" : "md:col-span-2";
  }
  return isPairSecond ? "md:col-span-2" : "col-span-1";
}

export function ProjectsPageClient() {
  const router = useRouter();
  const { openEnquiry, scrollToTarget, navigateToProject } = useHpad();

  const rootRef = useRef<HTMLDivElement>(null);
  const wiperBoxRef = useRef<HTMLDivElement>(null);
  const wiperTouchRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lockedAxis: "x" | "y" | null;
  }>({ active: false, startX: 0, startY: 0, lockedAxis: null });

  const [sectorFilter, setSectorFilter] = useState<"all" | ProjectSectorId>("all");
  const [wiperIdx, setWiperIdx] = useState(0);
  const [wipePercent, setWipePercent] = useState(52);
  const [isDraggingWiper, setIsDraggingWiper] = useState(false);

  const updateWipeFromClientX = (clientX: number) => {
    const el = wiperBoxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width <= 0) return;
    const pct = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setWipePercent(Math.round(pct));
  };

  const filteredProjects = useMemo(() => {
    if (sectorFilter === "all") return PROJECTS_CATALOG;
    return PROJECTS_CATALOG.filter((p) => p.sectorId === sectorFilter);
  }, [sectorFilter]);

  // Redirect legacy hash deep-links cleanly to dedicated /projects/[slug] route
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const match = PROJECTS_CATALOG.find((p) => p.slug === hash);
    if (match) {
      router.replace(`/projects/${match.slug}`);
    }
  }, [router]);

  // GSAP Hero & ScrollTrigger reveals
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    if (reduce || isMobile) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-bg]",
        { filter: "blur(14px) saturate(0.84) contrast(1.06) brightness(0.62)", scale: 1.06 },
        { filter: "blur(0px) saturate(0.84) contrast(1.06) brightness(0.62)", scale: 1, duration: 1.2 }
      )
        .from(
          "[data-hero-meta]",
          { filter: "blur(8px)", opacity: 0, duration: 0.55 },
          "-=0.9"
        )
        .from(
          "[data-mask-line]",
          { filter: "blur(14px)", opacity: 0, yPercent: 25, duration: 0.9, stagger: 0.1 },
          "-=0.75"
        )
        .from(
          "[data-hero-copy]",
          { filter: "blur(10px)", opacity: 0, duration: 0.65 },
          "-=0.55"
        )
        .from(
          "[data-ledger-item]",
          { filter: "blur(10px)", opacity: 0, duration: 0.6, stagger: 0.06 },
          "-=0.4"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("hrun:update"));
    });
    return () => cancelAnimationFrame(rafId);
  }, [sectorFilter]);

  useEffect(() => {
    try {
      const target = sessionStorage.getItem("kbp-project-return-target");
      if (target === "selected-projects") {
        sessionStorage.removeItem("kbp-project-return-target");
        sessionStorage.removeItem("kbp-selected-projects-scroll");
      }

      const querySector = new URLSearchParams(window.location.search).get("sector");
      if (
        querySector &&
        ["all", "residential", "commercial", "hospitality", "retail"].includes(
          querySector
        )
      ) {
        setSectorFilter(querySector as "all" | ProjectSectorId);
        if (window.location.hash === "#archive") {
          setTimeout(() => {
            scrollToTarget("#archive");
          }, 120);
        }
        return;
      }

      const savedSector = sessionStorage.getItem("kbp-projects-archive-sector");
      if (
        savedSector &&
        ["all", "residential", "commercial", "hospitality", "retail"].includes(
          savedSector
        )
      ) {
        setSectorFilter(savedSector as "all" | ProjectSectorId);
        sessionStorage.removeItem("kbp-projects-archive-sector");
      }
    } catch {
      // ignore
    }

    const onSectorEvent = (ev: Event) => {
      const custom = ev as CustomEvent<string | null>;
      const nextSector = custom.detail;
      if (
        nextSector &&
        ["all", "residential", "commercial", "hospitality", "retail"].includes(
          nextSector
        )
      ) {
        setSectorFilter(nextSector as "all" | ProjectSectorId);
        setTimeout(() => scrollToTarget("#archive"), 60);
      }
    };
    window.addEventListener("kbp:projects-sector", onSectorEvent);
    return () => {
      window.removeEventListener("kbp:projects-sector", onSectorEvent);
    };
  }, [scrollToTarget]);

  const openProjectPage = (
    project: ProjectRecord,
    sourceEl?: HTMLElement | null
  ) => {
    try {
      sessionStorage.setItem("kbp-project-return-target", "projects-archive");
      sessionStorage.setItem("kbp-projects-archive-scroll", String(window.scrollY));
      sessionStorage.setItem("kbp-projects-archive-sector", sectorFilter);
    } catch {
      // ignore
    }
    navigateToProject(
      {
        slug: project.slug,
        title: project.title,
        code: project.code,
        subtitle: `${project.sectorLabel} · ${project.location}`,
        coverImage: project.coverImage,
        direction: "forward",
      },
      sourceEl
    );
  };

  return (
    <div ref={rootRef} className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />

      {/* 1. ATMOSPHERIC ARCHITECTURAL HERO */}
      <section className={styles.hero} data-theme="night" data-studio="design">
        <div className={styles.heroBackdrop} aria-hidden="true">
          <img
            src="/assets/img/hero-realty-1600.webp"
            alt=""
            className={styles.heroBgImg}
            data-hero-bg=""
          />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroGridLines} aria-hidden="true" />

        <div className={styles.heroMetaBar} data-hero-meta="">
          <span>KBP Interior · Turnkey Portfolio</span>
          <span>Ahmedabad &amp; Pan-India · Since 1971</span>
        </div>

        <div className={styles.heroCenter}>
          <div>
            <span className={styles.heroOverline}>
              <span className={styles.heroOverlineMark} aria-hidden="true" />
              Selected Commissions
            </span>
            <h1 className={styles.heroDisplay}>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  Spaces Shaped
                </span>
              </span>
              <span className={styles.maskLine}>
                <span className={styles.maskInner} data-mask-line="">
                  <em className={styles.heroItalic}>In Matter &amp;</em>{" "}
                  Light.
                </span>
              </span>
            </h1>
          </div>

          <div className={styles.heroRightCol} data-hero-copy="">
            <p className={styles.heroSummary}>
              Luxury residences, corporate workspaces, hospitality venues, and
              flagship retail showrooms executed from technical drawing through
              workshop millwork and zero-snag handover.
            </p>
            <div className={styles.heroActions}>
              <a
                href="#archive"
                className={styles.linkUnderline}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#archive");
                }}
              >
                Browse Exhibition Plates ↓
              </a>
              <button
                type="button"
                className={styles.linkUnderline}
                onClick={() => openEnquiry("turnkey")}
              >
                Start a Turnkey Brief ↗
              </button>
            </div>
          </div>
        </div>

        <div className={styles.ledgerStrip} aria-label="Portfolio highlights">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className={styles.ledgerItem} data-ledger-item="">
              <span className={styles.ledgerNum}>{item.num}</span>
              <span className={styles.ledgerKey}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FILTERABLE PLATES & INDEX MONOGRAPH ARCHIVE */}
      <section
        id="archive"
        className={styles.archive}
        data-theme="paper"
        data-studio="design"
        aria-label="Project archive"
      >
        <div className={styles.archiveHead}>
          <div className={styles.filters} role="group" aria-label="Filter projects by sector">
            {SECTOR_TABS.map((tab) => {
              const count =
                tab.id === "all"
                  ? PROJECTS_CATALOG.length
                  : PROJECTS_CATALOG.filter((p) => p.sectorId === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  className={styles.filterBtn}
                  aria-pressed={sectorFilter === tab.id}
                  onClick={() => {
                    soundEngine.play("click", { vol: 0.4 });
                    setSectorFilter(tab.id);
                  }}
                >
                  <span>{tab.label}</span>
                  <sup className={styles.filterSup}>
                    {String(count).padStart(2, "0")}
                  </sup>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.layoutGridWrap}>
          <div key={sectorFilter} className={styles.layoutGridSurface}>
            <LayoutGrid
              className="p-0 max-w-none h-auto auto-rows-[clamp(245px,33svh,350px)]"
              cards={filteredProjects.map((project, idx) => ({
                id: idx + 1,
                className: getUnifiedSpanClass(filteredProjects.length, idx),
                thumbnail: project.coverImage,
                overlay: (
                  <div className={styles.plateOverlay}>
                    <span className={styles.plateOverlayMeta}>
                      {project.code} · {project.location}
                    </span>
                    <div className={styles.plateOverlayRow}>
                      <span className={styles.plateOverlayTitle}>
                        {project.title}
                      </span>
                      <span className={styles.plateOverlayArrow} aria-hidden="true">
                        Explore ↗
                      </span>
                    </div>
                  </div>
                ),
                content: (
                  <div>
                    <p className={styles.layoutGridKicker}>
                      {project.code} · {project.sectorLabel} · {project.location}
                    </p>
                    <p className="font-bold md:text-4xl text-xl text-white">
                      {project.title}
                    </p>
                  </div>
                ),
              }))}
              onCardClick={(card, el) => {
                const clickedProject = filteredProjects[card.id - 1];
                if (clickedProject) {
                  openProjectPage(clickedProject, el);
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ON-SITE TO HANDOVER CURTAIN */}
      <section
        className={styles.craftStage}
        data-theme="night"
        data-studio="construction"
        aria-label="Site transformation comparison"
      >
        <div
          ref={wiperBoxRef}
          className={`${styles.wiperBox} ${isDraggingWiper ? styles.wiperDragging : ""}`}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse") {
              setIsDraggingWiper(true);
              updateWipeFromClientX(e.clientX);
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // ignore
              }
              return;
            }
            wiperTouchRef.current = {
              active: true,
              startX: e.clientX,
              startY: e.clientY,
              lockedAxis: null,
            };
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              updateWipeFromClientX(e.clientX);
              return;
            }
            const t = wiperTouchRef.current;
            if (!t.active) return;
            const dx = e.clientX - t.startX;
            const dy = e.clientY - t.startY;
            if (!t.lockedAxis) {
              if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
              t.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
              if (t.lockedAxis === "x") {
                setIsDraggingWiper(true);
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // ignore
                }
              }
            }
            if (t.lockedAxis === "x") {
              updateWipeFromClientX(e.clientX);
            }
          }}
          onPointerUp={(e) => {
            if (e.pointerType !== "mouse") {
              const t = wiperTouchRef.current;
              // Tap anywhere on the comparison image to jump divider cleanly
              if (t.active && !t.lockedAxis) {
                updateWipeFromClientX(e.clientX);
              }
              wiperTouchRef.current = {
                active: false,
                startX: 0,
                startY: 0,
                lockedAxis: null,
              };
            }
            setIsDraggingWiper(false);
            try {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            } catch {
              // ignore
            }
          }}
          onPointerCancel={() => {
            wiperTouchRef.current = {
              active: false,
              startX: 0,
              startY: 0,
              lockedAxis: null,
            };
            setIsDraggingWiper(false);
          }}
        >
          {BEFORE_AFTER_PAIRS.map((pair, idx) => {
            const isActive = wiperIdx === idx;
            return (
              <div
                key={`before-${pair.id}`}
                className={styles.wiperSlide}
                data-active={isActive ? "true" : "false"}
                aria-hidden={!isActive}
              >
                <img
                  src={pair.beforeSrc}
                  alt={isActive ? pair.beforeAlt : ""}
                  className={styles.wiperImg}
                  draggable={false}
                  loading="eager"
                />
              </div>
            );
          })}
          <div
            className={styles.wiperAfterLayer}
            style={{ clipPath: `inset(0 0 0 ${wipePercent}%)` }}
          >
            {BEFORE_AFTER_PAIRS.map((pair, idx) => {
              const isActive = wiperIdx === idx;
              return (
                <div
                  key={`after-${pair.id}`}
                  className={styles.wiperSlide}
                  data-active={isActive ? "true" : "false"}
                  aria-hidden={!isActive}
                >
                  <img
                    src={pair.afterSrc}
                    alt={isActive ? pair.afterAlt : ""}
                    className={styles.wiperImg}
                    draggable={false}
                    loading="eager"
                  />
                </div>
              );
            })}
          </div>

          <div
            className={styles.wiperDivider}
            style={{ left: `${wipePercent}%` }}
            aria-hidden="true"
          >
            <span
              className={styles.wiperHandle}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") return;
                e.stopPropagation();
                wiperTouchRef.current = {
                  active: true,
                  startX: e.clientX,
                  startY: e.clientY,
                  lockedAxis: "x",
                };
                setIsDraggingWiper(true);
                try {
                  wiperBoxRef.current?.setPointerCapture(e.pointerId);
                } catch {
                  // ignore
                }
                updateWipeFromClientX(e.clientX);
              }}
            >
              ↔
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={wipePercent}
            aria-label="Compare on-site civil shell with finished handover interior"
            className={styles.wiperRange}
            onChange={(e) => setWipePercent(Number(e.target.value))}
          />

          <div className={styles.wiperTags}>
            <span className={styles.wiperTag}>
              <span className={styles.wiperTagFull}>On site · Civil &amp; MEP</span>
              <span className={styles.wiperTagShort}>On site</span>
            </span>
            <span className={styles.wiperTag}>{wipePercent}%</span>
            <span className={styles.wiperTag}>
              <span className={styles.wiperTagFull}>Handed over · Turnkey</span>
              <span className={styles.wiperTagShort}>Handed over</span>
            </span>
          </div>
        </div>

        <div className={styles.craftContent}>
          <span className={styles.chapterTag}>Before &amp; After</span>
          <h2 className={styles.craftTitle}>
            From bare slab to lived-in architecture.
          </h2>
          <p className={styles.craftCopy}>
            Slide the curtain across real KBP site studies — witnessing masonry,
            concealed MEP, and custom workshop carpentry resolve into handed-over
            interiors.
          </p>

          <div className={styles.wiperTabs} role="group" aria-label="Select transformation study">
            {BEFORE_AFTER_PAIRS.map((pair, idx) => (
              <button
                key={pair.id}
                type="button"
                className={styles.wiperTabBtn}
                aria-pressed={wiperIdx === idx}
                onClick={() => setWiperIdx(idx)}
              >
                0{idx + 1} · {WIPER_LABELS[idx] ?? "Study"}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={styles.linkUnderline}
            onClick={() => openEnquiry("turnkey")}
          >
            Commission a Turnkey Project ↗
          </button>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className={styles.closingBand} data-theme="paper" data-studio="design">
        <h2 className={styles.closingTitle}>
          Ready to build a space with permanence?
        </h2>
        <div className={styles.closingLinks}>
          <button
            type="button"
            className={styles.linkUnderline}
            onClick={() => openEnquiry("turnkey")}
          >
            Submit Project Brief ↗
          </button>
          <Link href="/about" className={styles.linkUnderline}>
            Our Practice &amp; Factories
          </Link>
          <Link href="/" className={styles.linkUnderline}>
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
