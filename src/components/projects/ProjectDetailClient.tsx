"use client";

import { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { BentoSpan, ProjectRecord } from "@/lib/site-data";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import styles from "./ProjectDetail.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

const SPAN_CLASS_MAP: Record<BentoSpan, string> = {
  hero: styles.spanHero,
  wide: styles.spanWide,
  tall: styles.spanTall,
  square: styles.spanSquare,
  panorama: styles.spanPanorama,
};

interface ProjectDetailClientProps {
  project: ProjectRecord;
  prevProject: ProjectRecord;
  nextProject: ProjectRecord;
}

export function ProjectDetailClient({
  project: initialProject,
  prevProject: initialPrev,
  nextProject: initialNext,
}: ProjectDetailClientProps) {
  const { cms } = useCms();
  const {
    openEnquiry,
    navigateToProject,
    isProjectTransitioning,
    menuOpen,
    enquiry,
  } = useHpad();
  const enquiryOpen = enquiry.open;

  const liveIdx = cms.projects.findIndex((p) => p.slug === initialProject.slug);
  const project = liveIdx >= 0 ? cms.projects[liveIdx] : initialProject;
  const prevProject =
    liveIdx >= 0
      ? cms.projects[(liveIdx - 1 + cms.projects.length) % cms.projects.length]
      : initialPrev;
  const nextProject =
    liveIdx >= 0
      ? cms.projects[(liveIdx + 1) % cms.projects.length]
      : initialNext;
  const rootRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const bentoGridRef = useRef<HTMLDivElement | null>(null);
  const scopeBandRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxImgRef = useRef<HTMLImageElement | null>(null);
  const floatingBackRef = useRef<HTMLButtonElement | null>(null);
  const floatingVisibleRef = useRef(false);
  const hasPlayedIntroRef = useRef<string | null>(null);
  const wasBehindCurtainRef = useRef(false);
  const wasLightboxOpenRef = useRef(false);
  const [fromSelectedProjects, setFromSelectedProjects] = useState(false);

  useEffect(() => {
    try {
      setFromSelectedProjects(
        sessionStorage.getItem("kbp-project-return-target") === "selected-projects"
      );
    } catch {
      // ignore
    }
  }, [project.slug]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [floatingVisible, setFloatingVisible] = useState(false);

  const handleBack = () =>
    navigateToProject({
      slug: project.slug,
      href: fromSelectedProjects ? "/" : "/projects",
      title: fromSelectedProjects ? "Selected projects" : "Completed projects",
      code: fromSelectedProjects ? "01 — 06" : "KBP · 1974",
      subtitle: fromSelectedProjects ? "KBP Interior Projects" : "All Projects",
      coverImage: project.coverImage,
      direction: "back",
      useHistoryBack: true,
    });

  // Floating "Back to projects" button: pops with GSAP below the KBP logo when scrolling up
  useEffect(() => {
    const blocked = menuOpen || enquiryOpen || lightboxIdx !== null || isProjectTransitioning;
    if (blocked) {
      if (floatingVisibleRef.current) {
        floatingVisibleRef.current = false;
        setFloatingVisible(false);
      }
      return;
    }

    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      let nextVisible = floatingVisibleRef.current;
      if (y < 180) {
        nextVisible = false;
      } else if (delta < -4) {
        nextVisible = true;
      } else if (delta > 6) {
        nextVisible = false;
      }

      if (nextVisible !== floatingVisibleRef.current) {
        floatingVisibleRef.current = nextVisible;
        setFloatingVisible(nextVisible);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [menuOpen, enquiryOpen, lightboxIdx, isProjectTransitioning]);

  useGSAP(
    () => {
      const btn = floatingBackRef.current;
      if (!btn) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (floatingVisible) {
        if (reduce) {
          gsap.set(btn, { autoAlpha: 1, y: 0, scale: 1 });
        } else {
          gsap.fromTo(
            btn,
            { autoAlpha: 0, y: -14, scale: 0.84 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.44,
              ease: "back.out(2.1)",
              overwrite: "auto",
            }
          );
        }
      } else {
        if (reduce) {
          gsap.set(btn, { autoAlpha: 0, y: 0, scale: 1 });
        } else {
          gsap.to(btn, {
            autoAlpha: 0,
            y: -10,
            scale: 0.92,
            duration: 0.22,
            ease: "power2.in",
            overwrite: "auto",
          });
        }
      }
    },
    { dependencies: [floatingVisible], scope: rootRef }
  );

  // Hero & ScrollTrigger entrance animations synced cleanly with expanding image overlay
  useGSAP(
    () => {
      const root = rootRef.current;
      const titleEl = titleRef.current;
      if (!root) return;

      if (isProjectTransitioning) {
        wasBehindCurtainRef.current = true;
        return;
      }
      const wasBehindCurtain = wasBehindCurtainRef.current;
      wasBehindCurtainRef.current = false;

      const isFirstIntroForSlug = hasPlayedIntroRef.current !== project.slug;
      hasPlayedIntroRef.current = project.slug;

      const mm = gsap.matchMedia();

      mm.add(
        {
          hasMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);
          if (reduceMotion) return;

          const baseDelay = wasBehindCurtain ? 0.04 : 0.06;

          let split: SplitText | null = null;
          const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
          // Keep already-painted mobile headings and summaries visible through hydration.
          if (!isMobile && titleEl && isFirstIntroForSlug) {
            let splitAnimated = false;
            split = SplitText.create(titleEl, {
              type: "lines,words",
              mask: "lines",
              autoSplit: true,
              onSplit(self) {
                if (splitAnimated) return;
                splitAnimated = true;
                return gsap.from(self.words, {
                  yPercent: 108,
                  filter: "blur(10px)",
                  autoAlpha: 0,
                  duration: 0.85,
                  delay: baseDelay,
                  stagger: 0.04,
                  ease: "power4.out",
                  clearProps: "transform,filter,opacity,visibility",
                });
              },
            });
          }

          if (!isMobile && isFirstIntroForSlug) {
            gsap.from("[data-detail-hero]", {
              y: 18,
              filter: "blur(12px)",
              autoAlpha: 0,
              duration: 0.78,
              delay: baseDelay + 0.06,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,filter,opacity,visibility",
            });
          }

          if (!isMobile && heroImgRef.current && heroWrapRef.current) {
            gsap.fromTo(
              heroImgRef.current,
              { yPercent: 0, scale: 1 },
              {
                yPercent: 6,
                scale: 1.05,
                ease: "none",
                scrollTrigger: {
                  trigger: heroWrapRef.current,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }

          // Touch users can reach the gallery before the scroll animation starts.
          if (!isMobile && bentoGridRef.current) {
            gsap.from("[data-bento-card]", {
              y: 38,
              scale: 0.96,
              autoAlpha: 0,
              clipPath: "inset(8% 0% 0% 0%)",
              duration: 0.85,
              stagger: { amount: 0.42, from: "start" },
              ease: "power3.out",
              clearProps: "transform,clipPath,opacity,visibility",
              scrollTrigger: {
                trigger: bentoGridRef.current,
                start: "top 86%",
                once: true,
              },
            });
          }

          if (scopeBandRef.current) {
            gsap.from("[data-scope-reveal]", {
              y: 22,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: scopeBandRef.current,
                start: "top 84%",
                once: true,
              },
            });
          }

          (document.fonts?.ready ?? Promise.resolve()).then(() => {
            ScrollTrigger.refresh();
          });

          return () => {
            split?.revert();
          };
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef, dependencies: [project.slug, isProjectTransitioning] }
  );

  // Lightbox keyboard navigation & entrance
  useEffect(() => {
    if (lightboxIdx === null) return;
    const total = project.gallery.length;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % total));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + total) % total));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, project.gallery.length]);

  useGSAP(
    () => {
      if (lightboxIdx === null || !lightboxRef.current) {
        wasLightboxOpenRef.current = false;
        return;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const justOpened = !wasLightboxOpenRef.current;
      wasLightboxOpenRef.current = true;
      if (reduce) return;

      if (justOpened) {
        gsap.fromTo(
          lightboxRef.current,
          { autoAlpha: 0, scale: 0.985 },
          { autoAlpha: 1, scale: 1, duration: 0.28, ease: "power2.out" }
        );
      }

      if (lightboxImgRef.current) {
        const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
        gsap.fromTo(
          lightboxImgRef.current,
          isMobile
            ? { scale: 1.02, opacity: 0.45 }
            : { filter: "blur(18px)", scale: 1.045, opacity: 0.25 },
          {
            ...(isMobile ? {} : { filter: "blur(0px)" }),
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.26 : 0.56,
            ease: "expo.out",
            clearProps: "filter,transform,opacity",
          }
        );
      }
    },
    { dependencies: [lightboxIdx] }
  );

  const activePlate =
    lightboxIdx !== null ? project.gallery[lightboxIdx] : null;

  return (
    <div ref={rootRef} className={styles.page}>
      <button
        ref={floatingBackRef}
        type="button"
        className={styles.floatingBackBtn}
        onClick={handleBack}
        aria-hidden={!floatingVisible}
        tabIndex={floatingVisible ? 0 : -1}
      >
        {fromSelectedProjects
          ? "← Back to selected projects"
          : "← Back to projects"}
      </button>

      {/* 1. ARCHITECTURAL FULL-SCREEN HERO (Matches DepartmentDrawer clip-path handoff) */}
      <section className={styles.hero} data-theme="night" data-studio="design">
        <div ref={heroWrapRef} className={styles.heroVisualWrap}>
          {project.coverImageMobile ? (
            (() => {
              const {
                props: { srcSet: mobileSrcSet },
              } = getImageProps({
                src: project.coverImageMobile,
                alt: project.coverAlt,
                fill: true,
                quality: 90,
                loading: "eager",
                fetchPriority: "high",
                sizes: "(max-width: 767px) 100vw, 1px",
              });
              const { props: desktopProps } = getImageProps({
                src: project.coverImage,
                alt: project.coverAlt,
                fill: true,
                quality: 90,
                loading: "eager",
                fetchPriority: "high",
                sizes: "100vw",
              });
              return (
                <picture>
                  <source
                    media="(max-width: 767px) and (orientation: portrait)"
                    srcSet={mobileSrcSet}
                  />
                  <img
                    {...desktopProps}
                    ref={heroImgRef}
                    alt={project.coverAlt}
                    className={styles.heroVisualImg}
                  />
                </picture>
              );
            })()
          ) : (
            <Image
              fill
              quality={90}
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              ref={heroImgRef}
              src={project.coverImage}
              alt={project.coverAlt}
              className={styles.heroVisualImg}
            />
          )}
          <div className={styles.heroVisualScrim} aria-hidden="true" />
        </div>

        <div className={styles.heroMetaBar} data-detail-hero="">
          <button
            type="button"
            className={styles.backBtn}
            onClick={handleBack}
          >
            {fromSelectedProjects
              ? "← Back to selected projects"
              : "← Back to projects"}
          </button>

          <span className={styles.heroCrumb}>
            {project.sectorLabel}
          </span>
        </div>

        <div className={styles.heroHeader}>
          <div>
            <span className={styles.heroOverline} data-detail-hero="">
              <i className={styles.heroOverlineMark} aria-hidden="true" />
              {project.sectorLabel}
            </span>
            <h1 ref={titleRef} className={styles.heroTitle}>
              {project.title}
            </h1>
          </div>

          <div className={styles.heroAside} data-detail-hero="">
            <p className={styles.heroSummary}>
              {project.summary}
            </p>
            <div className={styles.specStrip}>
              <div className={styles.specCell}>
                <span className={styles.specKey}>Location</span>
                <span className={styles.specVal}>{project.location}</span>
              </div>
              {Number(project.floorAreaSqFt) > 0 && (
                <div className={styles.specCell}>
                  <span className={styles.specKey}>Floor area</span>
                  <span className={styles.specVal}>{project.floorAreaSqFt} sq ft</span>
                </div>
              )}
              {project.showScope === true && project.area?.trim() ? (
                <div className={styles.specCell}>
                  <span className={styles.specKey}>Project scope</span>
                  <span className={styles.specVal}>{project.area}</span>
                </div>
              ) : null}
              <div className={styles.specCell}>
                <span className={styles.specKey}>Year</span>
                <span className={styles.specVal}>{project.year}</span>
              </div>
              {project.showDelivery === true && project.delivery?.trim() ? (
                <div className={styles.specCell}>
                  <span className={styles.specKey}>Delivery</span>
                  <span className={styles.specVal}>{project.delivery}</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROJECT PHOTO BENTO COLLECTION */}
      <section
        className={styles.bentoSection}
        data-theme="paper"
        data-studio="design"
        aria-label={`${project.title} photographs`}
      >
        <div ref={bentoGridRef} className={styles.bentoGrid}>
          {project.gallery.map((plate, idx) => {
            const matchesCover =
              Boolean(project.coverImage) && plate.src === project.coverImage;
            const resolvedMobileSrc =
              plate.mobileSrc ||
              (matchesCover ? project.coverImageMobile : undefined);
            const resolvedMobileAspect =
              plate.mobileAspect ||
              (matchesCover ? project.coverImageMobileAspect : undefined);
            return (
            <button
              key={`${project.slug}-${idx}`}
              type="button"
              data-bento-card=""
              className={`${styles.bentoCard} ${SPAN_CLASS_MAP[plate.span]}`}
              {...mobileAspectAttrs(resolvedMobileAspect)}
              onClick={() => {
                setLightboxIdx(idx);
              }}
              aria-label={`View ${plate.caption}`}
            >
              {resolvedMobileSrc ? (
                (() => {
                  const {
                    props: { srcSet: mobileSrcSet },
                  } = getImageProps({
                    src: resolvedMobileSrc,
                    alt: plate.alt,
                    fill: true,
                    quality: 90,
                    sizes: "(max-width: 767px) 100vw, 1px",
                  });
                  const { props: desktopProps } = getImageProps({
                    src: plate.src,
                    alt: plate.alt,
                    fill: true,
                    quality: 90,
                    loading: "lazy",
                    sizes:
                      plate.span === "hero" || plate.span === "panorama"
                        ? "(max-width: 767px) 320vw, 100vw"
                        : "(max-width: 767px) 320vw, 50vw",
                  });
                  return (
                    <picture>
                      <source
                        media="(max-width: 767px) and (orientation: portrait)"
                        srcSet={mobileSrcSet}
                      />
                      <img
                        {...desktopProps}
                        alt={plate.alt}
                        className={styles.bentoImg}
                      />
                    </picture>
                  );
                })()
              ) : (
                <Image
                  fill
                  quality={90}
                  sizes={plate.span === "hero" || plate.span === "panorama"
                    ? "(max-width: 767px) 320vw, 100vw"
                    : "(max-width: 767px) 320vw, 50vw"}
                  src={plate.src}
                  alt={plate.alt}
                  className={styles.bentoImg}
                  loading="lazy"
                />
              )}
              <div className={styles.bentoHoverScrim} aria-hidden="true" />
              <div className={styles.bentoHoverCaption} aria-hidden="true">
                <span className={styles.bentoCap}>{plate.caption}</span>
                <span className={styles.bentoExpandIcon}>↗</span>
              </div>
            </button>
            );
          })}
        </div>
      </section>

      {/* 3. EXECUTION BRIEF & TURNKEY DELIVERABLES */}
      <section
        ref={scopeBandRef}
        className={styles.scopeSection}
        data-theme="night"
        data-studio="design"
        data-scope-band=""
      >
        <div className={styles.scopeGrid}>
          <div data-scope-reveal="">
            <span className={styles.scopeKicker}>Project scope &amp; execution</span>
            <h2 className={styles.scopeHeading}>
              One responsible team from site preparation to final handover.
            </h2>
            <p className={styles.scopeBrief}>{project.brief}</p>
            <button
              type="button"
              className={styles.linkUnderline}
              onClick={() =>
                openEnquiry(
                  "turnkey",
                  "studio",
                  "Full Turnkey Package",
                  project.title
                )
              }
            >
              Discuss a similar project ↗
            </button>
          </div>

          <div className={styles.disciplinesBox}>
            {project.disciplines.map((discipline, idx) => (
              <div
                key={discipline}
                className={styles.disciplineRow}
                data-scope-reveal=""
              >
                <span className={styles.disciplineIdx}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={styles.disciplineName}>{discipline}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PREV / NEXT PROJECT SWITCHER */}
      <section
        className={styles.adjacentSection}
        data-theme="night"
        data-studio="design"
        aria-label="Adjacent projects"
      >
        <div className={styles.adjacentGrid}>
          <button
            type="button"
            className={styles.adjacentCard}
            onClick={(e) =>
              navigateToProject(
                {
                  slug: prevProject.slug,
                  title: prevProject.title,
                  code: prevProject.code,
                  subtitle: `${prevProject.sectorLabel} · ${prevProject.location}`,
                  coverImage: prevProject.coverImage,
                  direction: "forward",
                },
                e.currentTarget
              )
            }
          >
            <div
              className={styles.adjacentThumbWrap}
              {...mobileAspectAttrs(prevProject.coverImageMobileAspect)}
            >
              {prevProject.coverImageMobile ? (
                (() => {
                  const {
                    props: { srcSet: mobileSrcSet },
                  } = getImageProps({
                    src: prevProject.coverImageMobile,
                    alt: "",
                    fill: true,
                    quality: 90,
                    sizes: "(max-width: 767px) 120px, 1px",
                  });
                  const { props: desktopProps } = getImageProps({
                    src: prevProject.coverImage,
                    alt: "",
                    fill: true,
                    quality: 90,
                    sizes: "(max-width: 640px) 88px, 120px",
                  });
                  return (
                    <picture>
                      <source
                        media="(max-width: 767px) and (orientation: portrait)"
                        srcSet={mobileSrcSet}
                      />
                      <img
                        {...desktopProps}
                        alt=""
                        className={styles.adjacentThumb}
                      />
                    </picture>
                  );
                })()
              ) : (
                <Image
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 88px, 120px"
                  src={prevProject.coverImage}
                  alt=""
                  className={styles.adjacentThumb}
                />
              )}
            </div>
            <div className={styles.adjacentMeta}>
              <span className={styles.adjacentDir}>← Previous project</span>
              <span className={styles.adjacentTitle}>{prevProject.title}</span>
            </div>
          </button>

          <button
            type="button"
            className={styles.adjacentCard}
            onClick={(e) =>
              navigateToProject(
                {
                  slug: nextProject.slug,
                  title: nextProject.title,
                  code: nextProject.code,
                  subtitle: `${nextProject.sectorLabel} · ${nextProject.location}`,
                  coverImage: nextProject.coverImage,
                  direction: "forward",
                },
                e.currentTarget
              )
            }
          >
            <div
              className={styles.adjacentThumbWrap}
              {...mobileAspectAttrs(nextProject.coverImageMobileAspect)}
            >
              {nextProject.coverImageMobile ? (
                (() => {
                  const {
                    props: { srcSet: mobileSrcSet },
                  } = getImageProps({
                    src: nextProject.coverImageMobile,
                    alt: "",
                    fill: true,
                    quality: 90,
                    sizes: "(max-width: 767px) 120px, 1px",
                  });
                  const { props: desktopProps } = getImageProps({
                    src: nextProject.coverImage,
                    alt: "",
                    fill: true,
                    quality: 90,
                    sizes: "(max-width: 640px) 88px, 120px",
                  });
                  return (
                    <picture>
                      <source
                        media="(max-width: 767px) and (orientation: portrait)"
                        srcSet={mobileSrcSet}
                      />
                      <img
                        {...desktopProps}
                        alt=""
                        className={styles.adjacentThumb}
                      />
                    </picture>
                  );
                })()
              ) : (
                <Image
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 88px, 120px"
                  src={nextProject.coverImage}
                  alt=""
                  className={styles.adjacentThumb}
                />
              )}
            </div>
            <div className={styles.adjacentMeta}>
              <span className={styles.adjacentDir}>Next project →</span>
              <span className={styles.adjacentTitle}>{nextProject.title}</span>
            </div>
          </button>
        </div>
      </section>

      {/* FULLSCREEN PLATE LIGHTBOX */}
      {activePlate &&
        createPortal(
          <div
            ref={lightboxRef}
            className={styles.lightbox}
            data-theme="night"
            role="dialog"
            aria-modal="true"
            aria-label={activePlate.caption}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className={styles.lightboxTop}
              onClick={(e) => e.stopPropagation()}
            >
              <span className={styles.lightboxCounter}>
                {project.title} ·{" "}
                {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(project.gallery.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photograph viewer"
              >
                Close ×
              </button>
            </div>

            <div
              className={styles.lightboxStage}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                if (!window.matchMedia("(max-width: 768px)").matches) return;
                if (e.touches.length !== 1) return;
                touchStartRef.current = {
                  x: e.touches[0].clientX,
                  y: e.touches[0].clientY,
                };
              }}
              onTouchMove={(e) => {
                if (!touchStartRef.current || !lightboxImgRef.current) return;
                const dx = e.touches[0].clientX - touchStartRef.current.x;
                const dy = e.touches[0].clientY - touchStartRef.current.y;
                if (Math.abs(dx) > Math.abs(dy)) {
                  if (Math.abs(dx) >= 48) {
                    touchStartRef.current = null;
                    setLightboxIdx((i) => {
                      if (i === null) return 0;
                      const total = project.gallery.length;
                      return dx < 0 ? (i + 1) % total : (i - 1 + total) % total;
                    });
                    return;
                  }
                  lightboxImgRef.current.style.transform = `translate3d(${dx * 0.35}px, 0, 0)`;
                }
              }}
              onTouchEnd={(e) => {
                const start = touchStartRef.current;
                touchStartRef.current = null;
                if (!start) return;
                const touch = e.changedTouches[0];
                const dx = touch.clientX - start.x;
                const dy = touch.clientY - start.y;
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
                  setLightboxIdx((i) => {
                    if (i === null) return 0;
                    const total = project.gallery.length;
                    return dx < 0 ? (i + 1) % total : (i - 1 + total) % total;
                  });
                } else if (lightboxImgRef.current) {
                  gsap.to(lightboxImgRef.current, {
                    x: 0,
                    duration: 0.25,
                    ease: "power2.out",
                    clearProps: "transform",
                  });
                }
              }}
              onTouchCancel={() => {
                touchStartRef.current = null;
                if (lightboxImgRef.current) {
                  gsap.to(lightboxImgRef.current, {
                    x: 0,
                    duration: 0.25,
                    ease: "power2.out",
                    clearProps: "transform",
                  });
                }
              }}
            >
              {(() => {
                const activeMobileSrc =
                  activePlate.mobileSrc ||
                  (project.coverImage && activePlate.src === project.coverImage
                    ? project.coverImageMobile
                    : undefined);
                return (
                  <picture style={{ display: "contents" }}>
                    {activeMobileSrc ? (
                      <source
                        media="(max-width: 767px) and (orientation: portrait)"
                        srcSet={activeMobileSrc}
                      />
                    ) : null}
                    <img
                      ref={lightboxImgRef}
                      key={activeMobileSrc ? `${activePlate.src}-${activeMobileSrc}` : activePlate.src}
                      src={activePlate.src}
                      alt={activePlate.alt}
                      className={styles.lightboxImg}
                    />
                  </picture>
                );
              })()}
            </div>

            <div
              className={styles.lightboxBottom}
              onClick={(e) => e.stopPropagation()}
            >
              <span className={styles.lightboxCap}>{activePlate.caption}</span>
              <div className={styles.lightboxNav}>
                <button
                  type="button"
                  className={styles.lightboxNavBtn}
                  onClick={() =>
                    setLightboxIdx((i) =>
                      i === null
                        ? 0
                        : (i - 1 + project.gallery.length) %
                          project.gallery.length
                    )
                  }
                >
                  ← Previous photo
                </button>
                <button
                  type="button"
                  className={styles.lightboxNavBtn}
                  onClick={() =>
                    setLightboxIdx((i) =>
                      i === null ? 0 : (i + 1) % project.gallery.length
                    )
                  }
                >
                  Next photo →
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
