"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BEFORE_AFTER_PAIRS,
  PROJECTS_CATALOG,
  type ProjectRecord,
  type ProjectSectorId,
} from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { soundEngine } from "@/lib/sound-engine";
import styles from "./ProjectsPage.module.css";

gsap.registerPlugin(ScrollTrigger);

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
  { id: "pharma-healthcare", label: "Pharma & Healthcare" },
  { id: "corporate-industrial", label: "Corporate & Industrial" },
  { id: "real-estate", label: "Real Estate" },
  { id: "hospitality-education", label: "Hospitality & Education" },
];

const WIPER_LABELS = [
  "Hallway · Stone & Lighting",
  "Salon · Timber & Drapery",
  "Suite · Bespoke Millwork",
];

const HERO_METRICS = [
  { num: "1.4M+", label: "Sq. Ft. Executed" },
  { num: "04", label: "Industry Sectors" },
  { num: "08", label: "Turnkey Disciplines" },
  { num: "1971.", label: "Ahmedabad & Pan-India" },
];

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
  const { openEnquiry, scrollToTarget } = useHpad();

  const rootRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0, rot: 0 });
  const rafRef = useRef<number>(0);

  const [sectorFilter, setSectorFilter] = useState<"all" | ProjectSectorId>("all");
  const [viewMode, setViewMode] = useState<"plates" | "index">("plates");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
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

  const activeProject = useMemo(
    () => PROJECTS_CATALOG.find((p) => p.slug === activeSlug) ?? null,
    [activeSlug]
  );

  // Hash-based direct project opening after mount (prevents SSR hydration mismatch)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const match = PROJECTS_CATALOG.find((p) => p.slug === hash);
      if (match) setActiveSlug(match.slug);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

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

  // Animate visible plates cleanly when switching filter or returning to plates mode
  useEffect(() => {
    if (viewMode !== "plates" || !rootRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-plate-card]",
        { opacity: 0, filter: "blur(12px)", y: 22 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "filter,transform",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [sectorFilter, viewMode]);

  // Lenis pause & Escape handler while dossier is open
  useEffect(() => {
    const lenis = (window as unknown as {
      __lenis?: { stop: () => void; start: () => void };
    }).__lenis;
    const unlockIfClear = () => {
      const H = document.documentElement;
      if (!H.classList.contains("sheet-open") && !H.classList.contains("menu-open")) {
        lenis?.start();
      }
    };

    if (activeProject) {
      document.documentElement.classList.add("dview-open");
      lenis?.stop();
    } else {
      document.documentElement.classList.remove("dview-open");
      unlockIfClear();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeProject) {
        setActiveSlug(null);
        soundEngine.play("close", { vol: 0.35 });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("dview-open");
      unlockIfClear();
    };
  }, [activeProject]);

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

  const openIndexPopup = (project: ProjectRecord, e: MouseEvent<HTMLButtonElement>) => {
    const wasClosed = !popup.open;
    targetRef.current = { x: e.clientX, y: e.clientY };
    if (wasClosed) {
      currentRef.current = { x: e.clientX, y: e.clientY, rot: 0 };
      if (popupRef.current) {
        positionPopupElement(popupRef.current, e.clientX, e.clientY, 0);
      }
    }
    if (popup.key !== project.slug || wasClosed) {
      soundEngine.play("hover", { vol: 0.18 });
    }
    setPopup({ open: true, key: project.slug, image: project.coverImage });
    syncRaf();
  };

  const openProjectDossier = (slug: string) => {
    soundEngine.play("open", { vol: 0.4 });
    setPopup((prev) => (prev.open ? { ...prev, open: false } : prev));
    setActiveSlug(slug);
    window.history.replaceState(null, "", `#${slug}`);
  };

  const closeProjectDossier = () => {
    soundEngine.play("close", { vol: 0.35 });
    setActiveSlug(null);
    window.history.replaceState(null, "", window.location.pathname);
  };

  const activeIdx = activeProject
    ? PROJECTS_CATALOG.findIndex((p) => p.slug === activeProject.slug)
    : -1;
  const prevProject =
    activeIdx >= 0
      ? PROJECTS_CATALOG[
          (activeIdx - 1 + PROJECTS_CATALOG.length) % PROJECTS_CATALOG.length
        ]
      : null;
  const nextProject =
    activeIdx >= 0
      ? PROJECTS_CATALOG[(activeIdx + 1) % PROJECTS_CATALOG.length]
      : null;

  const activeWipePair = BEFORE_AFTER_PAIRS[wiperIdx] ?? BEFORE_AFTER_PAIRS[0];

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
          <span>Pharmaceuticals · Corporate · Real Estate · Hospitality</span>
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
              Turnkey interiors, corporate campuses, healthcare sanctuaries, and
              hospitality pavilions executed from technical drawing through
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
          <div className={styles.platesGrid}>
            {filteredProjects.map((project, index) => {
              const spanClass =
                index % 2 === 0
                  ? project.aspect === "wide"
                    ? styles.plateWide
                    : styles.plateTall
                  : project.aspect === "tall"
                    ? styles.plateTall
                    : styles.plateWide;

              return (
                <article
                  key={project.slug}
                  className={`${styles.plateCard} ${spanClass}`}
                  data-plate-card=""
                >
                  <button
                    type="button"
                    className={styles.plateTrigger}
                    data-cursor="Inspect"
                    onClick={() => openProjectDossier(project.slug)}
                  >
                    <div className={styles.plateTopBar}>
                      <span>{project.code}</span>
                      <span>
                        {project.year} · {project.location}
                      </span>
                    </div>

                    <div className={styles.plateFrame}>
                      <img
                        src={project.coverImage}
                        alt={project.coverAlt}
                        className={styles.plateImg}
                        loading={index < 2 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </div>

                    <div className={styles.plateBody}>
                      <div className={styles.plateTitleRow}>
                        <h2 className={styles.plateTitle}>{project.title}</h2>
                        <span className={styles.plateArea}>{project.area}</span>
                      </div>
                      <p className={styles.plateSummary}>{project.summary}</p>
                      <div className={styles.plateMetaFoot}>
                        <span>{project.sectorLabel}</span>
                        <span>Inspect Dossier ↗</span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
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
                  onMouseEnter={(e) => openIndexPopup(project, e)}
                  onMouseMove={(e) => {
                    if (!popup.open) return;
                    targetRef.current = { x: e.clientX, y: e.clientY };
                    syncRaf();
                  }}
                  onMouseLeave={() =>
                    setPopup((prev) => (prev.open ? { ...prev, open: false } : prev))
                  }
                  onClick={() => openProjectDossier(project.slug)}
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
          <img
            src={activeWipePair.beforeSrc}
            alt={activeWipePair.beforeAlt}
            className={styles.wiperImg}
            loading="lazy"
          />
          <div
            className={styles.wiperAfterLayer}
            style={{ clipPath: `inset(0 0 0 ${wipePercent}%)` }}
          >
            <img
              src={activeWipePair.afterSrc}
              alt={activeWipePair.afterAlt}
              className={styles.wiperImg}
              loading="lazy"
            />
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

      {/* Interactive Case Study Dossier Overlay */}
      {isClient &&
        activeProject &&
        createPortal(
          <div
            className={styles.dossier}
            data-theme="night"
            data-studio="design"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
          >
            <div className={styles.dossierTop}>
              <span className={styles.dossierCrumb}>
                {activeProject.code} · {activeProject.sectorLabel}
              </span>
              <button
                type="button"
                className={styles.dossierClose}
                onClick={closeProjectDossier}
                aria-label="Close project dossier"
              >
                Close ×
              </button>
            </div>

            <div className={styles.dossierBody}>
              <div className={styles.dossierLeft}>
                <h2 id="dossier-title" className={styles.dossierTitle}>
                  {activeProject.title}
                </h2>

                <div className={styles.dossierSpecs}>
                  <div className={styles.dossierSpecCell}>
                    <span className={styles.dossierSpecKey}>Location</span>
                    <span className={styles.dossierSpecVal}>
                      {activeProject.location}
                    </span>
                  </div>
                  <div className={styles.dossierSpecCell}>
                    <span className={styles.dossierSpecKey}>Executed Area</span>
                    <span className={styles.dossierSpecVal}>
                      {activeProject.area}
                    </span>
                  </div>
                  <div className={styles.dossierSpecCell}>
                    <span className={styles.dossierSpecKey}>Completion</span>
                    <span className={styles.dossierSpecVal}>
                      {activeProject.year}
                    </span>
                  </div>
                  <div className={styles.dossierSpecCell}>
                    <span className={styles.dossierSpecKey}>Contract Mode</span>
                    <span className={styles.dossierSpecVal}>
                      {activeProject.delivery}
                    </span>
                  </div>
                </div>

                <p className={styles.dossierBrief}>{activeProject.brief}</p>

                <div>
                  <span className={styles.dossierSpecKey}>
                    Integrated Scope Executed
                  </span>
                  <ul
                    className={styles.dossierDisciplines}
                    style={{ marginTop: 12 }}
                  >
                    {activeProject.disciplines.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    className={styles.linkUnderline}
                    onClick={() => {
                      const title = activeProject.title;
                      closeProjectDossier();
                      openEnquiry(
                        "turnkey",
                        "studio",
                        "Full Turnkey Package",
                        title
                      );
                    }}
                  >
                    Enquire About a Similar Commission ↗
                  </button>
                </div>
              </div>

              <div className={styles.dossierRight}>
                {activeProject.gallery.map((plate) => (
                  <figure key={plate.caption} className={styles.dossierPlate}>
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      className={styles.dossierPlateImg}
                      loading="eager"
                    />
                    <figcaption className={styles.dossierPlateCap}>
                      {plate.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {prevProject && nextProject && (
              <div className={styles.dossierNav}>
                <button
                  type="button"
                  className={styles.dossierNavBtn}
                  onClick={() => openProjectDossier(prevProject.slug)}
                >
                  ← {prevProject.title}
                </button>
                <button
                  type="button"
                  className={styles.dossierNavBtn}
                  onClick={() => openProjectDossier(nextProject.slug)}
                >
                  {nextProject.title} →
                </button>
              </div>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}
