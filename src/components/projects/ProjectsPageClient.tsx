"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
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

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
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

function positionPopupElement(
  el: HTMLDivElement,
  x: number,
  y: number,
  tiltDeg: number
) {
  const card = el.firstElementChild as HTMLElement | null;
  const width = card?.offsetWidth || 292;
  const height = card?.offsetHeight || 219;
  const margin = 16;
  const halfW = width / 2;
  const clampedX = Math.max(
    margin + halfW,
    Math.min(window.innerWidth - margin - halfW, x)
  );
  const placeBelow = y - height - 22 < 72;
  const clampedY = Math.max(
    margin,
    Math.min(window.innerHeight - margin, y)
  );

  el.dataset.place = placeBelow ? "below" : "above";
  el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(
    1
  )}px, 0)`;
  el.style.setProperty("--tilt", `${tiltDeg.toFixed(2)}deg`);
}

export function ProjectsPageClient() {
  const isClient = useIsClient();
  const router = useRouter();
  const { openEnquiry, scrollToTarget, navigateToProject } = useHpad();

  const rootRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0, rot: 0 });
  const lastTouchTimeRef = useRef(0);
  const rafRef = useRef<number>(0);

  const [sectorFilter, setSectorFilter] = useState<"all" | ProjectSectorId>("all");
  const [viewMode, setViewMode] = useState<"plates" | "index">("plates");
  const [wiperIdx, setWiperIdx] = useState(0);
  const [wipePercent, setWipePercent] = useState(52);
  const [popup, setPopup] = useState<{
    open: boolean;
    key: string;
    image: string;
  }>({ open: false, key: "", image: "" });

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
    if (reduce) return;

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
  }, [sectorFilter, viewMode]);

  // Floating hover popup animation loop for Index view
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const syncRaf = useCallback(() => {
    if (rafRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      const el = popupRef.current;
      if (!el) {
        rafRef.current = 0;
        return;
      }

      if (reduced) {
        currentRef.current = { ...targetRef.current, rot: 0 };
        positionPopupElement(el, currentRef.current.x, currentRef.current.y, 0);
        rafRef.current = 0;
        return;
      }

      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.22;
      currentRef.current.y += dy * 0.22;
      const targetRot = Math.max(-3.5, Math.min(3.5, dx * 0.09));
      currentRef.current.rot += (targetRot - currentRef.current.rot) * 0.18;

      positionPopupElement(
        el,
        currentRef.current.x,
        currentRef.current.y,
        currentRef.current.rot
      );

      if (
        Math.abs(dx) > 0.25 ||
        Math.abs(dy) > 0.25 ||
        Math.abs(currentRef.current.rot) > 0.04
      ) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const openIndexPopupAt = (
    project: ProjectRecord,
    x: number,
    y: number
  ) => {
    const wasClosed = !popup.open;
    targetRef.current = { x, y };
    if (wasClosed) {
      currentRef.current = { x, y, rot: 0 };
      if (popupRef.current) {
        positionPopupElement(popupRef.current, x, y, 0);
      }
    }
    if (popup.key !== project.slug || wasClosed) {
      soundEngine.play("hover", { vol: 0.18 });
    }
    setPopup({ open: true, key: project.slug, image: project.coverImage });
    syncRaf();
  };

  const openIndexPopup = (project: ProjectRecord, e: MouseEvent<HTMLButtonElement>) => {
    if (Date.now() - lastTouchTimeRef.current < 600) return;
    openIndexPopupAt(project, e.clientX, e.clientY);
  };

  const handleIndexFocus = (
    project: ProjectRecord,
    e: FocusEvent<HTMLButtonElement>
  ) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const arrow = e.currentTarget.querySelector<HTMLElement>(`.${styles.indexArrow}`);
    const rect = (arrow ?? e.currentTarget).getBoundingClientRect();
    openIndexPopupAt(project, rect.left + rect.width / 2, rect.top);
  };

  const openProjectPage = (
    project: ProjectRecord,
    sourceEl?: HTMLElement | null
  ) => {
    setPopup((prev) => (prev.open ? { ...prev, open: false } : prev));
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
            src="/assets/img/wk-garden-pavilion-1080.webp"
            alt=""
            className={styles.heroBgImg}
            data-hero-bg=""
          />
          <div className={styles.heroScrim} />
        </div>
        <div className={styles.heroGridLines} aria-hidden="true" />

        <div className={styles.heroMetaBar} data-hero-meta="">
          <span>KBP Interior · Built Monograph 1971—2026</span>
          <span>Residential · Commercial · Hospitality · Retail</span>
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
                  In <em className={styles.heroItalic}>Matter</em> &amp; Light.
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

          <div className={styles.viewSwitch} role="group" aria-label="Archive view mode">
            <button
              type="button"
              className={styles.viewBtn}
              aria-pressed={viewMode === "plates"}
              onClick={() => setViewMode("plates")}
            >
              Plates
            </button>
            <button
              type="button"
              className={styles.viewBtn}
              aria-pressed={viewMode === "index"}
              onClick={() => setViewMode("index")}
            >
              Index
            </button>
          </div>
        </div>

        {viewMode === "plates" ? (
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
        ) : (
          <ul
            className={styles.indexLedger}
            onMouseLeave={() =>
              setPopup((prev) => (prev.open ? { ...prev, open: false } : prev))
            }
          >
            {filteredProjects.map((project) => (
              <li key={project.slug}>
                <button
                  type="button"
                  className={styles.indexRow}
                  onTouchStart={() => {
                    lastTouchTimeRef.current = Date.now();
                  }}
                  onMouseEnter={(e) => openIndexPopup(project, e)}
                  onMouseMove={(e) => {
                    if (Date.now() - lastTouchTimeRef.current < 600 || !popup.open) return;
                    targetRef.current = { x: e.clientX, y: e.clientY };
                    syncRaf();
                  }}
                  onMouseLeave={() =>
                    setPopup((prev) => (prev.open ? { ...prev, open: false } : prev))
                  }
                  onFocus={(e) => handleIndexFocus(project, e)}
                  onBlur={() =>
                    setPopup((prev) => (prev.open ? { ...prev, open: false } : prev))
                  }
                  onClick={() => openProjectPage(project)}
                >
                  <span className={styles.indexCode}>{project.code}</span>
                  <span className={styles.indexTitle}>{project.title}</span>
                  <span className={styles.indexSector}>{project.sectorLabel}</span>
                  <span className={styles.indexArea}>{project.area}</span>
                  <span className={styles.indexCity}>{project.location}</span>
                  <span className={styles.indexArrow} aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 3. INTERACTIVE ON-SITE TO HANDOVER CURTAIN */}
      <section
        className={styles.craftStage}
        data-theme="night"
        data-studio="construction"
        aria-label="Site transformation comparison"
      >
        <div
          className={styles.wiperBox}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            const pct = Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100));
            setWipePercent(Math.round(pct));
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
            <span className={styles.wiperHandle}>↔</span>
          </div>

          <input
            type="range"
            min={4}
            max={96}
            value={wipePercent}
            aria-label="Compare on-site civil shell with finished handover interior"
            className={styles.wiperRange}
            onChange={(e) => setWipePercent(Number(e.target.value))}
          />

          <div className={styles.wiperTags}>
            <span className={styles.wiperTag}>On site · Civil &amp; MEP</span>
            <span className={styles.wiperTag}>{wipePercent}%</span>
            <span className={styles.wiperTag}>Handed over · Turnkey</span>
          </div>
        </div>

        <div className={styles.craftContent}>
          <span className={styles.chapterTag}>01 — 08 Execution Standard</span>
          <h2 className={styles.craftTitle}>
            From bare concrete shell to move-in ready precision.
          </h2>
          <p className={styles.craftCopy}>
            Move across the photograph to compare raw structural masonry and laid
            marble sub-floors with workshop-milled paneling, integrated concealed
            MEP services, and final turnkey styling.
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
            Commission Full Turnkey Execution ↗
          </button>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className={styles.closingBand} data-theme="paper" data-studio="design">
        <h2 className={styles.closingTitle}>
          Have technical drawings or starting from bare shell?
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

      {/* Floating Arrow-Tracked Hover Photo for Index Mode */}
      {isClient &&
        createPortal(
          <div
            ref={popupRef}
            className={`${styles.popup} ${popup.open ? styles.popupOpen : ""}`}
            data-place="above"
            aria-hidden="true"
          >
            {popup.image && (
              <div className={styles.popupAnchor}>
                <div className={styles.popupTilt}>
                  <div className={styles.popupCard}>
                    <img
                      key={popup.key}
                      src={popup.image}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className={styles.popupImg}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}
