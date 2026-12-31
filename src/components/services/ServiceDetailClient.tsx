"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { DepartmentData } from "@/lib/site-data";
import { DISCIPLINE_ICONS } from "@/lib/discipline-icons";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import styles from "./ServiceDetail.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

interface ServiceDetailClientProps {
  department: DepartmentData;
  prevDepartment: DepartmentData;
  nextDepartment: DepartmentData;
}

export function ServiceDetailClient({
  department: initialDept,
  prevDepartment: initialPrev,
  nextDepartment: initialNext,
}: ServiceDetailClientProps) {
  const { cms } = useCms();
  const { openEnquiry, menuOpen, enquiry } = useHpad();
  const enquiryOpen = enquiry.open;

  const list = cms.home_departments;
  const liveIdx = list.findIndex((d) => d.id === initialDept.id);
  const dept = liveIdx >= 0 ? list[liveIdx] : initialDept;
  const prevDept =
    liveIdx >= 0 ? list[(liveIdx - 1 + list.length) % list.length] : initialPrev;
  const nextDept = liveIdx >= 0 ? list[(liveIdx + 1) % list.length] : initialNext;

  const Icon =
    DISCIPLINE_ICONS[dept.icon || dept.id] ?? DISCIPLINE_ICONS["space-planning"];
  const gallery = dept.gallery.filter((item) => Boolean(item.src));

  const rootRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const floatingBackRef = useRef<HTMLAnchorElement | null>(null);
  const floatingVisibleRef = useRef(false);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxImgRef = useRef<HTMLImageElement | null>(null);
  const wasLightboxOpenRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [floatingVisible, setFloatingVisible] = useState(false);

  // Floating "Back to services" button below the logo when scrolling up
  useEffect(() => {
    const blocked = menuOpen || enquiryOpen || lightboxIdx !== null;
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
  }, [menuOpen, enquiryOpen, lightboxIdx]);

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
      } else if (reduce) {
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
    },
    { dependencies: [floatingVisible], scope: rootRef }
  );

  // Scoped GSAP entrance & scroll choreography
  useGSAP(
    () => {
      const root = rootRef.current;
      const titleEl = titleRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          hasMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          const isMobile = window.matchMedia(
            "(max-width: 768px), (pointer: coarse)"
          ).matches;
          let split: SplitText | null = null;

          if (!isMobile && titleEl) {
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
                  duration: 0.8,
                  stagger: 0.035,
                  ease: "power4.out",
                  clearProps: "transform,filter,opacity,visibility",
                });
              },
            });
          }

          if (!isMobile) {
            gsap.from("[data-service-hero]", {
              y: 16,
              filter: "blur(12px)",
              autoAlpha: 0,
              duration: 0.72,
              delay: 0.08,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,filter,opacity,visibility",
            });

            if (heroImgRef.current && heroWrapRef.current) {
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

            gsap.utils
              .toArray<HTMLElement>("[data-service-reveal]")
              .forEach((el) => {
                gsap.from(el, {
                  y: 22,
                  autoAlpha: 0,
                  duration: 0.68,
                  ease: "power3.out",
                  clearProps: "transform,opacity,visibility",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                });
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
    { scope: rootRef, dependencies: [dept.id] }
  );

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const total = gallery.length;
    if (total === 0) return;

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
  }, [lightboxIdx, gallery.length]);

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
        const isMobile = window.matchMedia(
          "(max-width: 768px), (pointer: coarse)"
        ).matches;
        gsap.fromTo(
          lightboxImgRef.current,
          isMobile
            ? { scale: 1.02, opacity: 0.45 }
            : { filter: "blur(18px)", scale: 1.045, opacity: 0.25 },
          {
            ...(isMobile ? {} : { filter: "blur(0px)" }),
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.26 : 0.52,
            ease: "expo.out",
            clearProps: "filter,transform,opacity",
          }
        );
      }
    },
    { dependencies: [lightboxIdx] }
  );

  const activePhoto = lightboxIdx !== null ? gallery[lightboxIdx] : null;
  const serviceHref = (id: string) => `/services/${encodeURIComponent(id)}`;
  const stepNumber = dept.number.split("/")[0]?.trim() || dept.number;

  return (
    <div ref={rootRef} className={styles.page}>
      <Link
        ref={floatingBackRef}
        href="/#departments"
        className={styles.floatingBackLink}
        aria-hidden={!floatingVisible}
        tabIndex={floatingVisible ? 0 : -1}
      >
        ← Back to services
      </Link>

      {/* 1. ARCHITECTURAL HERO */}
      <section className={styles.hero} data-theme="night" data-studio="design">
        <div ref={heroWrapRef} className={styles.heroVisualWrap}>
          {dept.image ? (
            <Image
              fill
              sizes="100vw"
              quality={90}
              loading="eager"
              fetchPriority="high"
              ref={heroImgRef}
              src={dept.image}
              alt={dept.imageAlt || `${dept.name} — KBP Interior Projects`}
              className={styles.heroVisualImg}
            />
          ) : null}
          <div className={styles.heroVisualScrim} aria-hidden="true" />
        </div>

        <div className={styles.heroMetaBar} data-service-hero="">
          <Link href="/#departments" className={styles.backLink}>
            ← Back to services
          </Link>
          <span className={styles.heroCrumb}>{dept.number}</span>
        </div>

        <div className={styles.heroHeader}>
          <div>
            <span className={styles.heroOverline} data-service-hero="">
              <span className={styles.heroIcon} aria-hidden="true">
                <Icon size={16} strokeWidth={1.5} />
              </span>
              <i className={styles.heroOverlineMark} aria-hidden="true" />
              <span>{stepNumber} / KBP Interior Projects</span>
            </span>
            <h1 ref={titleRef} className={styles.heroTitle}>
              {dept.name}
            </h1>
          </div>

          <div className={styles.heroAside} data-service-hero="">
            <p className={styles.heroSummary}>{dept.description}</p>
            <div className={styles.heroActions}>
              <button
                type="button"
                className={styles.primaryAction}
                onClick={() => openEnquiry("design", "studio", dept.name)}
              >
                {dept.enquireLabel || "Discuss your project"}
              </button>
              {dept.drawerHref ? (
                <a
                  href={dept.drawerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryAction}
                >
                  Explore more ↗
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 2. INCLUDED SCOPE */}
      {dept.scopeItems?.length ? (
        <section
          className={styles.scopeSection}
          data-theme="paper"
          data-studio="design"
          aria-labelledby="service-scope-heading"
        >
          <div className={styles.scopeGrid}>
            <div data-service-reveal="">
              <span className={styles.sectionKicker}>Included scope</span>
              <h2 id="service-scope-heading" className={styles.scopeHeading}>
                {dept.scopeTitle || dept.name}
              </h2>
              <p className={styles.scopeNote}>
                Delivered from approved drawings through coordinated site
                supervision, quality checks, and final handover by one
                responsible project team.
              </p>
              <button
                type="button"
                className={styles.darkAction}
                onClick={() => openEnquiry("design", "studio", dept.name)}
              >
                {dept.enquireLabel || "Discuss your project"}
              </button>
            </div>

            <ul className={styles.scopeList}>
              {dept.scopeItems.map((item, idx) => (
                <li
                  key={`${item}-${idx}`}
                  className={styles.scopeRow}
                  data-service-reveal=""
                >
                  <span className={styles.scopeIdx}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.scopeText}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* 3. SERVICE PHOTO GALLERY */}
      {gallery.length > 0 ? (
        <section
          className={styles.gallerySection}
          data-theme="paper"
          data-studio="design"
          aria-labelledby="service-gallery-heading"
        >
          <div className={styles.galleryHeader} data-service-reveal="">
            <div>
              <span className={styles.sectionKicker}>Selected work &amp; references</span>
              <h2 id="service-gallery-heading" className={styles.galleryHeading}>
                On-site &amp; workshop view
              </h2>
            </div>
            <span className={styles.galleryCount}>
              {String(gallery.length).padStart(2, "0")}{" "}
              {gallery.length === 1 ? "photograph" : "photographs"}
            </span>
          </div>

          <div
            className={`${styles.galleryGrid} ${
              gallery.length === 2 ? styles.galleryGridTwo : ""
            }`}
          >
            {gallery.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                data-service-reveal=""
                className={styles.galleryCard}
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View photograph: ${item.alt || dept.name}`}
              >
                <Image
                  fill
                  quality={90}
                  sizes={
                    gallery.length === 2
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                  }
                  src={item.src}
                  alt={item.alt || `${dept.name} — photograph ${idx + 1}`}
                  className={styles.galleryImg}
                />
                <div className={styles.galleryScrim} aria-hidden="true" />
                <div className={styles.galleryCaption} aria-hidden="true">
                  <span className={styles.galleryCapText}>
                    {item.alt || dept.name}
                  </span>
                  <span className={styles.galleryExpand}>↗</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* 4. CALL TO ACTION */}
      <section className={styles.ctaSection} data-theme="night" data-studio="design">
        <div className={styles.ctaInner} data-service-reveal="">
          <div>
            <span className={styles.sectionKicker}>{dept.name}</span>
            <h2 className={styles.ctaHeading}>
              Discuss your project with our team.
            </h2>
          </div>
          <div className={styles.ctaActions}>
            <button
              type="button"
              className={styles.primaryAction}
              onClick={() => openEnquiry("design", "studio", dept.name)}
            >
              Discuss your project
            </button>
            <Link href="/projects" className={styles.secondaryAction}>
              Explore our projects
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PREVIOUS / NEXT SERVICE */}
      {list.length > 1 || prevDept.id !== dept.id ? (
        <section
          className={styles.adjacentSection}
          data-theme="night"
          data-studio="design"
          aria-label="Other services"
        >
          <div className={styles.adjacentGrid}>
            <Link href={serviceHref(prevDept.id)} className={styles.adjacentCard}>
              <div className={styles.adjacentThumbWrap}>
                {prevDept.image ? (
                  <Image
                    fill
                    sizes="(max-width: 640px) 92px, 124px"
                    src={prevDept.image}
                    alt=""
                    className={styles.adjacentThumb}
                  />
                ) : null}
              </div>
              <div className={styles.adjacentMeta}>
                <span className={styles.adjacentDir}>← Previous service</span>
                <span className={styles.adjacentTitle}>{prevDept.name}</span>
              </div>
            </Link>

            <Link href={serviceHref(nextDept.id)} className={styles.adjacentCard}>
              <div className={styles.adjacentThumbWrap}>
                {nextDept.image ? (
                  <Image
                    fill
                    sizes="(max-width: 640px) 92px, 124px"
                    src={nextDept.image}
                    alt=""
                    className={styles.adjacentThumb}
                  />
                ) : null}
              </div>
              <div className={styles.adjacentMeta}>
                <span className={styles.adjacentDir}>Next service →</span>
                <span className={styles.adjacentTitle}>{nextDept.name}</span>
              </div>
            </Link>
          </div>
        </section>
      ) : null}

      {/* FULLSCREEN LIGHTBOX */}
      {activePhoto &&
        createPortal(
          <div
            ref={lightboxRef}
            className={styles.lightbox}
            data-theme="night"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt || dept.name}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className={styles.lightboxTop}
              onClick={(e) => e.stopPropagation()}
            >
              <span className={styles.lightboxCounter}>
                {dept.name} · {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(gallery.length).padStart(2, "0")}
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
                      const total = gallery.length;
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
                    const total = gallery.length;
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
              <img
                ref={lightboxImgRef}
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt || dept.name}
                className={styles.lightboxImg}
              />
            </div>

            <div
              className={styles.lightboxBottom}
              onClick={(e) => e.stopPropagation()}
            >
              <span className={styles.lightboxCap}>
                {activePhoto.alt || dept.name}
              </span>
              {gallery.length > 1 ? (
                <div className={styles.lightboxNav}>
                  <button
                    type="button"
                    className={styles.lightboxNavBtn}
                    onClick={() =>
                      setLightboxIdx((i) =>
                        i === null ? 0 : (i - 1 + gallery.length) % gallery.length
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
                        i === null ? 0 : (i + 1) % gallery.length
                      )
                    }
                  >
                    Next photo →
                  </button>
                </div>
              ) : null}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
