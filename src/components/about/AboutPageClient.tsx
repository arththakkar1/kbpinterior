"use client";

import Image, { getImageProps } from "next/image";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AboutChapterItem, AboutLeaderProfile } from "@/lib/cms-defaults";
import { resolveLeaderParagraphs } from "@/lib/leader-paragraphs";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import styles from "./AboutPage.module.css";

const leadershipSans = Inter({
  subsets: ["latin"],
  variable: "--font-leadership-sans",
  weight: ["400", "500", "600"],
});

const leadershipDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-leadership-display",
  weight: ["500", "600", "700"],
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part.replace(/[^A-Za-z]/g, ""))
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => part[0].toUpperCase())
    .join(".");
}

const LEDGER_METRICS = [
  { num: "1974.", label: "52+ years in custom carpentry" },
  { num: "1.4M+", label: "Sq. ft. executed across India" },
  { num: "200+", label: "In-house craftsmen and engineers" },
  { num: "02", label: "Manufacturing units (1 upcoming)" },
];

const PRACTICE_CHAPTERS = [
  {
    src: "/images/departments/millwork-timber-living.webp",
    alt: "Custom carpentry and joinery workshop work in Ahmedabad",
    tab: "1974",
    kicker: "01 · Our beginning",
    title: "Custom carpentry and joinery.",
    copy: "KBP Interior Projects started in Ahmedabad as a workshop focused on custom carpentry, joinery, and furniture contracting. Careful workmanship and honest materials earned the trust of homeowners and project teams.",
    stat: "52+ Yrs",
    statDesc: "Carpentry and joinery experience since 1974",
  },
  {
    src: "/images/departments/design-analysis-materials.webp",
    alt: "Material samples prepared for turnkey interior and exterior contracting",
    tab: "2008",
    kicker: "02 · Full turnkey execution",
    title: "Complete interior and exterior contracting.",
    copy: "To give clients one responsible team on complex commercial and residential projects, KBP expanded into full turnkey execution — combining civil works, MEP (Mechanical, Electrical and Plumbing), custom joinery, factory-made furniture, and interior finishes.",
    stat: "1.4M+",
    statDesc: "Sq. ft. completed across India",
  },
  {
    src: "/images/projects/green-hills-cover.webp",
    alt: "Completed turnkey project and KBP Modular Furniture division",
    tab: "Today",
    kicker: "03 · Present day",
    title: "Pan-India execution and modular furniture.",
    copy: "Working across Ahmedabad, Gujarat, and major cities in India with 125–200 craftsmen, engineers, and site specialists, KBP executes projects supported by our Shilaj manufacturing unit, an upcoming 75,000 sq. ft. facility in Santej, and our KBP Modular Furniture division.",
    stat: "200+",
    statDesc: "In-house team · 1 active unit & 1 upcoming",
  },
];

const LEADERSHIP_PILLARS = [
  {
    num: "01",
    title: "In-house manufacturing",
    detail:
      "We make furniture and joinery in our Shilaj unit (with an upcoming 75,000 sq. ft. facility at Santej, Kalol, Gandhinagar) and source materials directly. This keeps material quality consistent and avoids unnecessary middlemen.",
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
    copy: "Factory-made furniture and custom joinery are built in our manufacturing units while civil, MEP, and finishing works progress on site.",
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
    key: "Unit 02 · Upcoming Project (75,000 sq. ft.)",
    val: "SR. 1817, Santej, Kalol, Gandhinagar, Gujarat, India — upcoming manufacturing facility",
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

export type AboutSectionKey =
  | "hero"
  | "heritage"
  | "founder"
  | "sectors"
  | "methodology"
  | "manufacturing";

export function AboutPageClient({
  onlySection,
}: {
  onlySection?: AboutSectionKey;
} = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const legacyStRef = useRef<ScrollTrigger | null>(null);
  const legacyIdxRef = useRef(0);
  const leadershipGenRef = useRef(0);
  const leadershipParaRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeGen, setActiveGen] = useState(0);
  const [activePara, setActivePara] = useState(0);
  const { openEnquiry } = useHpad();
  const { cms } = useCms();
  const about = cms.about_page;
  const { founder } = about;
  const chapters: AboutChapterItem[] =
    about.chapters.length > 0 ? about.chapters : PRACTICE_CHAPTERS;
  const safeChapter = Math.min(activeChapter, chapters.length - 1);
  const leaders: AboutLeaderProfile[] =
    founder.leaders && founder.leaders.length > 0
      ? founder.leaders
      : (founder.successors || []).map((name) => ({
          name,
          role: founder.successorRole || "Second generation",
          bio: "",
          image: "",
          imageAlt: `Portrait of ${name}`,
        }));
  const leadershipPeople = [
    {
      key: "founder",
      name: founder.name,
      role: founder.role,
      image: founder.image,
      mobileImage: founder.mobileImage,
      mobileAspect: founder.mobileAspect,
      imageAlt: founder.imageAlt || `Portrait of ${founder.name}`,
      captionLeft: founder.captionLeft || founder.name,
      captionRight: founder.captionRight || founder.role,
      paragraphs: resolveLeaderParagraphs(founder.paragraphs, founder.bio),
    },
    ...leaders.map((leader, idx) => ({
      key: `leader-${idx}`,
      name: leader.name,
      role: leader.role || founder.successorRole || "Second generation",
      image: leader.image,
      mobileImage: leader.mobileImage,
      mobileAspect: leader.mobileAspect,
      imageAlt: leader.imageAlt || `Portrait of ${leader.name}`,
      captionLeft: leader.name,
      captionRight: leader.role || founder.successorRole || "Second generation",
      paragraphs: resolveLeaderParagraphs(leader.paragraphs, leader.bio),
    })),
  ];
  const safeActiveGen = Math.min(activeGen, leadershipPeople.length - 1);
  const activePersonParaCount = Math.max(
    1,
    leadershipPeople[safeActiveGen]?.paragraphs.length || 1
  );
  const safeActivePara = Math.min(activePara, activePersonParaCount - 1);
  const totalBeats = leadershipPeople.reduce(
    (sum, p) => sum + Math.max(1, p.paragraphs.length),
    0
  );

  const jumpToChapter = (idx: number) => {
    const st = legacyStRef.current;
    if (!st) {
      setActiveChapter(idx);
      return;
    }
    const progress =
      chapters.length <= 1 ? 0 : (idx + 0.5) / chapters.length;
    const targetY = st.start + (st.end - st.start) * progress;
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (y: number, opts?: { duration?: number }) => void };
      }
    ).__lenis;
    if (lenis) lenis.scrollTo(targetY, { duration: 0.9 });
    else window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useGSAP(
    () => {
      if (onlySection) return;
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 960px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const isDesktop = Boolean(ctx.conditions?.desktop);

          // 1. Hero entrance timeline
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.fromTo(
            "[data-hero-bg]",
            { scale: isDesktop ? 1.07 : 1.04 },
            { scale: 1, duration: 1.15 }
          )
            .from(
              "[data-hero-meta]",
              { opacity: 0, y: 12, duration: 0.5, clearProps: "opacity,transform" },
              "-=0.88"
            )
            .from(
              "[data-mask-line]",
              {
                opacity: 0,
                y: isDesktop ? 28 : 16,
                duration: 0.72,
                stagger: 0.09,
                clearProps: "opacity,transform",
              },
              "-=0.72"
            )
            .from(
              "[data-hero-copy]",
              { opacity: 0, y: 16, duration: 0.55, clearProps: "opacity,transform" },
              "-=0.5"
            )
            .from(
              "[data-ledger-item]",
              {
                opacity: 0,
                y: 14,
                duration: 0.5,
                stagger: 0.06,
                clearProps: "opacity,transform",
              },
              "-=0.4"
            );

          // Hero scroll parallax (desktop smooth scrub)
          if (isDesktop) {
            gsap.to("[data-hero-bg]", {
              yPercent: 14,
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-hero-section]",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
            gsap.to("[data-hero-center]", {
              yPercent: -8,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-hero-section]",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          // 2. PINNED Heritage / Legacy timeline (stops and steps through 1974 → 2008 → Today)
          if (isDesktop && chapters.length > 1) {
            const legacyTl = gsap.timeline({ defaults: { ease: "none" } });
            legacyTl.fromTo(
              "[data-legacy-progress]",
              { scaleX: 0 },
              { scaleX: 1, duration: 1, ease: "none" },
              0
            );
            legacyTl.fromTo(
              "[data-legacy-media-inner]",
              { scale: 1.08 },
              { scale: 1, duration: 1, ease: "none" },
              0
            );

            const legacySt = ScrollTrigger.create({
              trigger: "[data-legacy-section]",
              start: "top top",
              end: () =>
                `+=${Math.round(
                  window.innerHeight * Math.max(1.8, (chapters.length - 1) * 1.15)
                )}`,
              pin: true,
              scrub: 0.6,
              animation: legacyTl,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  chapters.length - 1,
                  Math.floor(self.progress * chapters.length)
                );
                if (idx !== legacyIdxRef.current) {
                  legacyIdxRef.current = idx;
                  setActiveChapter(idx);
                }
              },
            });
            legacyStRef.current = legacySt;
          } else {
            gsap.from("[data-legacy-content] > *", {
              opacity: 0,
              y: 22,
              duration: 0.65,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: "[data-legacy-section]",
                start: "top 82%",
                once: true,
              },
            });
          }

          // 3. PINNED Leadership Showcase — 3 phases: Bansilal → Kishor → Rahul
          // Each person's left photo stays locked in place while only the right-side paragraphs blur-swap (3 steps per person)
          if (isDesktop) {
            const actEls = gsap.utils.toArray<HTMLElement>(
              "[data-leadership-act]",
              rootRef.current
            );
            const totalActs = actEls.length;

            if (totalActs > 0) {
              const windows: { start: number; end: number; paraCount: number }[] = [];
              let cursor = 0;

              actEls.forEach((actEl, idx) => {
                const paraEls = gsap.utils.toArray<HTMLElement>(
                  "[data-leader-para]",
                  actEl
                );
                const paraCount = Math.max(1, paraEls.length);
                windows.push({ start: cursor, end: cursor + paraCount, paraCount });
                cursor += paraCount;

                gsap.set(actEl, {
                  autoAlpha: idx === 0 ? 1 : 0,
                  filter: idx === 0 ? "blur(0px)" : "blur(18px)",
                  scale: idx === 0 ? 1 : 1.02,
                  y: 0,
                });

                paraEls.forEach((pEl, k) => {
                  gsap.set(pEl, {
                    autoAlpha: k === 0 ? 1 : 0,
                    filter: k === 0 ? "blur(0px)" : "blur(14px)",
                    y: 0,
                  });
                });
              });

              const timelineTotal = Math.max(1, cursor);
              gsap.set("[data-leadership-progress]", { scaleX: 0 });

              const leadTl = gsap.timeline({ defaults: { ease: "power2.out" } });

              leadTl.to(
                "[data-leadership-progress]",
                { scaleX: 1, duration: timelineTotal, ease: "none" },
                0
              );

              actEls.forEach((actEl, idx) => {
                const win = windows[idx];
                const paraEls = gsap.utils.toArray<HTMLElement>(
                  "[data-leader-para]",
                  actEl
                );

                // Focus the whole phase (photo + name) in cleanly when entering a new person
                if (idx > 0) {
                  leadTl.to(
                    actEl,
                    {
                      autoAlpha: 1,
                      filter: "blur(0px)",
                      scale: 1,
                      duration: 0.32,
                      ease: "power2.out",
                    },
                    win.start - 0.16
                  );
                }

                // Keep the photo completely steady while ONLY the right-side paragraphs blur-swap
                paraEls.forEach((pEl, k) => {
                  const beatStart = win.start + k;
                  if (k > 0) {
                    leadTl.to(
                      pEl,
                      {
                        autoAlpha: 1,
                        filter: "blur(0px)",
                        duration: 0.24,
                        ease: "power2.out",
                      },
                      beatStart - 0.1
                    );
                  }
                  if (k < paraEls.length - 1) {
                    leadTl.to(
                      pEl,
                      {
                        autoAlpha: 0,
                        filter: "blur(14px)",
                        duration: 0.2,
                        ease: "power2.inOut",
                      },
                      beatStart + 0.72
                    );
                  }
                });

                // Blur out cleanly in place only after the person's final paragraph finishes
                if (idx < totalActs - 1) {
                  leadTl.to(
                    actEl,
                    {
                      autoAlpha: 0,
                      filter: "blur(18px)",
                      scale: 0.985,
                      duration: 0.26,
                      ease: "power2.inOut",
                    },
                    win.end - 0.22
                  );
                }
              });

              ScrollTrigger.create({
                trigger: "[data-leadership-pin]",
                start: "top top",
                end: () => `+=${Math.round(window.innerHeight * timelineTotal * 0.72)}`,
                pin: true,
                scrub: 0.6,
                animation: leadTl,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const beat = Math.min(
                    timelineTotal - 0.0001,
                    Math.max(0, self.progress * timelineTotal)
                  );
                  let nextGen = 0;
                  let nextPara = 0;
                  for (let i = 0; i < windows.length; i++) {
                    if (beat >= windows[i].start) {
                      nextGen = i;
                      nextPara = Math.min(
                        windows[i].paraCount - 1,
                        Math.floor(beat - windows[i].start)
                      );
                    }
                  }
                  if (nextGen !== leadershipGenRef.current) {
                    leadershipGenRef.current = nextGen;
                    setActiveGen(nextGen);
                  }
                  if (nextPara !== leadershipParaRef.current) {
                    leadershipParaRef.current = nextPara;
                    setActivePara(nextPara);
                  }
                },
              });
            }
          } else {
            // Mobile & tablet: clean vertical stack in the same format with gentle reveals
            gsap.utils
              .toArray<HTMLElement>("[data-leadership-act]", rootRef.current)
              .forEach((actEl) => {
                const items = actEl.querySelectorAll("[data-founder-item]");
                if (!items.length) return;
                gsap.from(items, {
                  opacity: 0,
                  y: 22,
                  duration: 0.65,
                  stagger: 0.1,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                  scrollTrigger: {
                    trigger: actEl,
                    start: "top 84%",
                    once: true,
                  },
                });
              });
          }

          // 4. How we work pillars + animated hairline rules
          gsap.from("[data-pillar-rule]", {
            scaleX: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.inOut",
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-pillars-block]",
              start: "top 84%",
              once: true,
            },
          });

          gsap.from("[data-pillar-item]", {
            opacity: 0,
            y: 18,
            duration: 0.58,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-pillars-block]",
              start: "top 84%",
              once: true,
            },
          });

          // 5. 7 Core Sectors Served
          gsap.from("[data-sectors-head]", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-sectors-section]",
              start: "top 84%",
              once: true,
            },
          });

          gsap.from("[data-sector-card]", {
            opacity: 0,
            y: 28,
            duration: 0.65,
            stagger: { amount: 0.42, from: "start" },
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-sectors-grid]",
              start: "top 86%",
              once: true,
            },
          });

          if (isDesktop) {
            gsap.utils
              .toArray<HTMLElement>("[data-sector-img]", rootRef.current)
              .forEach((img) => {
                gsap.fromTo(
                  img,
                  { yPercent: -4, scale: 1.09 },
                  {
                    yPercent: 4,
                    scale: 1.09,
                    ease: "none",
                    scrollTrigger: {
                      trigger: img.parentElement,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                    },
                  }
                );
              });
          }

          // 6. Six-step project process
          gsap.from("[data-methodology-head]", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-methodology-section]",
              start: "top 84%",
              once: true,
            },
          });

          gsap.from("[data-stage-cell]", {
            opacity: 0,
            y: 24,
            duration: 0.6,
            stagger: { amount: 0.36, from: "start" },
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-stages-grid]",
              start: "top 86%",
              once: true,
            },
          });

          // 7. Two Ahmedabad Factories — dual-speed parallax collage + ledger rows
          gsap.from("[data-factories-copy]", {
            opacity: 0,
            y: 24,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-factories-section]",
              start: "top 82%",
              once: true,
            },
          });

          gsap.from("[data-spec-row]", {
            opacity: 0,
            x: isDesktop ? -16 : 0,
            y: isDesktop ? 0 : 12,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-spec-ledger]",
              start: "top 86%",
              once: true,
            },
          });

          if (isDesktop) {
            gsap.fromTo(
              "[data-collage-main]",
              { y: 26 },
              {
                y: -26,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-collage-wrap]",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
            gsap.fromTo(
              "[data-collage-inset]",
              { y: 54 },
              {
                y: -44,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-collage-wrap]",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          gsap.from("[data-location-col]", {
            opacity: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.07,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-locations-grid]",
              start: "top 88%",
              once: true,
            },
          });

          gsap.from("[data-closing-band]", {
            opacity: 0,
            y: 22,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: "[data-closing-band]",
              start: "top 90%",
              once: true,
            },
          });

          return () => {
            legacyStRef.current = null;
            legacyIdxRef.current = 0;
            leadershipGenRef.current = 0;
            leadershipParaRef.current = 0;
          };
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [onlySection, leadershipPeople.length, totalBeats], revertOnUpdate: true }
  );

  // Recalculate trigger positions once fonts settle or dynamic CMS chapters/leaders load
  useEffect(() => {
    if (onlySection) return;
    let active = true;
    const refresh = () => {
      if (!active) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const id = requestAnimationFrame(refresh);
    document.fonts?.ready?.then(refresh);
    return () => {
      active = false;
      cancelAnimationFrame(id);
    };
  }, [chapters.length, leaders.length, onlySection]);

  return (
    <div
      ref={rootRef}
      className={`${styles.page} ${onlySection ? styles.previewOnly : ""}`}
    >
      <div className={styles.grain} aria-hidden="true" />

      {/* 1. FULL-BLEED ARCHITECTURAL HERO */}
      {!onlySection || onlySection === "hero" ? (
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
            <a href={`tel:${cms.footer_contact.phone.replace(/[^+\d]/g, "")}`}>{cms.footer_contact.phone}</a>
            {about.hero.phone2?.match(/\d/) && <a href={`tel:${about.hero.phone2.replace(/[^+\d]/g, "")}`}>{about.hero.phone2}</a>}
            <a href={`mailto:${cms.footer_contact.email}`}>{cms.footer_contact.email}</a>
          </div>
        </div>

        <div className={styles.heroCenter} data-hero-center="">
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
      ) : null}

      {/* 2. 100SVH FULL-HEIGHT 3-ACT PINNED LEGACY STAGE */}
      {!onlySection || onlySection === "heritage" ? (
      <section
        className={styles.legacy}
        data-theme="paper"
        data-studio="design"
        data-legacy-section=""
      >
        <div
          className={styles.legacyMediaCol}
          data-legacy-media=""
          {...mobileAspectAttrs(chapters[safeChapter]?.mobileAspect)}
        >
          <div className={styles.legacyMediaScale} data-legacy-media-inner="">
            {chapters.map((chap, idx) =>
              chap.src ? (
                <Image width={1600} height={1067} sizes="(max-width: 960px) 100vw, 50vw"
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
        </div>

        <div className={styles.legacyContentCol} data-legacy-content="">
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
                  onClick={() => jumpToChapter(idx)}
                >
                  {chap.tab}
                </button>
              ))}
            </div>
            <div
              className={styles.legacyProgress}
              data-legacy-progress=""
              aria-hidden="true"
            />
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
      ) : null}

      {/* 3. FOUNDER & LEADERSHIP PROFILE */}
      {!onlySection || onlySection === "founder" ? (
      <section
        className={styles.founderSection}
        id="founder"
        data-theme="night"
        data-studio="design"
        data-founder-section=""
        aria-labelledby="leadership-heading"
      >
        <div
          className={`${styles.leadershipPin} ${leadershipSans.variable} ${leadershipDisplay.variable}`}
          data-leadership-pin=""
        >
          {leadershipPeople.map((person, pIdx) => (
            <div
              key={person.key}
              className={styles.leadershipAct}
              data-leadership-act={String(pIdx + 1)}
            >
              <div className={styles.founderGrid}>
                <figure className={styles.workshop} data-founder-item="">
                  <div
                    className={styles.workshopFrame}
                    {...mobileAspectAttrs(person.mobileAspect)}
                  >
                    {person.image ? (
                      person.mobileImage ? (
                        (() => {
                          const {
                            props: { srcSet: mobileSrcSet },
                          } = getImageProps({
                            src: person.mobileImage,
                            alt: person.imageAlt,
                            fill: true,
                            quality: 90,
                            sizes: "(max-width: 767px) 100vw, 1px",
                          });
                          const { props: desktopProps } = getImageProps({
                            src: person.image,
                            alt: person.imageAlt,
                            fill: true,
                            quality: 90,
                            loading: "lazy",
                            sizes:
                              "(max-width: 767px) 320vw, (max-width: 960px) 100vw, 44vw",
                          });
                          return (
                            <picture>
                              <source
                                media="(max-width: 767px) and (orientation: portrait)"
                                srcSet={mobileSrcSet}
                              />
                              <img
                                {...desktopProps}
                                alt={person.imageAlt}
                                className={styles.leaderPhoto}
                                data-act-media=""
                              />
                            </picture>
                          );
                        })()
                      ) : (
                        <Image
                          fill
                          quality={90}
                          sizes="(max-width: 767px) 320vw, (max-width: 960px) 100vw, 44vw"
                          src={person.image}
                          alt={person.imageAlt}
                          className={styles.leaderPhoto}
                          data-act-media=""
                          loading="lazy"
                        />
                      )
                    ) : (
                      <div
                        className={styles.leaderPlaceholder}
                        role="img"
                        aria-label={person.imageAlt}
                        data-act-media=""
                      >
                        <span className={styles.leaderMonogram} aria-hidden="true">
                          {getInitials(person.name)}
                        </span>
                        <span className={styles.leaderPlaceholderLabel}>
                          Portrait forthcoming
                        </span>
                      </div>
                    )}
                  </div>
                  <figcaption className={styles.founderCaption}>
                    <span>{person.captionLeft}</span>
                    {person.captionRight ? <span>{person.captionRight}</span> : null}
                  </figcaption>
                </figure>

                <div className={styles.founderContent} data-founder-item="">
                  <h2
                    className={styles.leadershipHeading}
                    id={pIdx === 0 ? "leadership-heading" : undefined}
                  >
                    {founder.sectionTag}
                  </h2>
                  <div className={styles.generation}>
                    <p className={styles.founderRole}>{person.role}</p>
                    <h3 className={styles.founderName}>{person.name}</h3>
                    {person.paragraphs.length > 0 ? (
                      <>
                        <div className={styles.paragraphStage}>
                          {person.paragraphs.map((text, k) => (
                            <p
                              key={`${person.key}-p-${k}`}
                              className={`${styles.founderBio} ${styles.paragraphItem}`}
                              data-leader-para=""
                            >
                              {text}
                            </p>
                          ))}
                        </div>
                        {person.paragraphs.length > 1 ? (
                          <div className={styles.paragraphSteps} aria-hidden="true">
                            {person.paragraphs.map((_, k) => (
                              <span
                                key={`${person.key}-dot-${k}`}
                                className={styles.paragraphStepDot}
                                data-active={
                                  safeActiveGen === pIdx && safeActivePara === k
                                }
                              />
                            ))}
                            <span className={styles.paragraphStepLabel}>
                              {String(
                                (safeActiveGen === pIdx ? safeActivePara : 0) + 1
                              ).padStart(2, "0")}{" "}
                              / {String(person.paragraphs.length).padStart(2, "0")}
                            </span>
                          </div>
                        ) : null}
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className={styles.leadershipRail} aria-hidden="true">
            <span className={styles.leadershipRailLabel}>
              {leadershipPeople[safeActiveGen]?.role}
              {" · "}
              {leadershipPeople[safeActiveGen]?.name}
            </span>
            <div className={styles.leadershipRailTrack}>
              <div
                className={styles.leadershipRailFill}
                data-leadership-progress=""
              />
            </div>
            <span className={styles.leadershipRailCount}>
              {String(safeActiveGen + 1).padStart(2, "0")} /{" "}
              {String(leadershipPeople.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Full-width Family Photo Hero between Leadership and How we work */}
        <div
          className={`${styles.familyHeroWrap} ${leadershipSans.variable} ${leadershipDisplay.variable}`}
        >
          <figure className={styles.familyHeroFigure}>
            <div
              className={styles.familyHeroFrame}
              {...mobileAspectAttrs(founder.familyPhoto?.mobileAspect)}
            >
              {founder.familyPhoto?.image ? (
                founder.familyPhoto.mobileImage ? (
                  (() => {
                    const altText =
                      founder.familyPhoto.alt || "The Pawar family";
                    const {
                      props: { srcSet: mobileSrcSet },
                    } = getImageProps({
                      src: founder.familyPhoto.mobileImage,
                      alt: altText,
                      fill: true,
                      quality: 90,
                      sizes: "(max-width: 767px) 100vw, 1px",
                    });
                    const { props: desktopProps } = getImageProps({
                      src: founder.familyPhoto.image,
                      alt: altText,
                      fill: true,
                      quality: 90,
                      loading: "lazy",
                      sizes: "(max-width: 767px) 320vw, 100vw",
                    });
                    return (
                      <picture>
                        <source
                          media="(max-width: 767px) and (orientation: portrait)"
                          srcSet={mobileSrcSet}
                        />
                        <img
                          {...desktopProps}
                          alt={altText}
                          className={styles.familyHeroImg}
                        />
                      </picture>
                    );
                  })()
                ) : (
                  <Image
                    fill
                    quality={90}
                    sizes="(max-width: 767px) 320vw, 100vw"
                    src={founder.familyPhoto.image}
                    alt={founder.familyPhoto.alt || "The Pawar family"}
                    className={styles.familyHeroImg}
                    loading="lazy"
                  />
                )
              ) : (
                <div
                  className={styles.leaderPlaceholder}
                  role="img"
                  aria-label={founder.familyPhoto?.alt || "The Pawar family"}
                >
                  <span className={styles.leaderMonogram} aria-hidden="true">
                    KBP
                  </span>
                  <span className={styles.leaderPlaceholderLabel}>
                    Family photo forthcoming
                  </span>
                </div>
              )}
            </div>
            {founder.familyPhoto?.caption ? (
              <figcaption className={styles.familyHeroCaption}>
                {founder.familyPhoto.caption}
              </figcaption>
            ) : null}
          </figure>
        </div>

        <div className={styles.pillarsWrap}>
          <div className={styles.pillarsBlock} data-pillars-block="">
            <h2 className={styles.leadershipHeading}>{founder.pillarsTag}</h2>
            <div className={styles.pillarRule} data-pillar-rule="" />
            {(founder.pillars || LEADERSHIP_PILLARS).map((pillar, idx) => (
              <div key={`${pillar.title}-${idx}`}>
                <div className={styles.pillarItem} data-pillar-item="">
                  <span className={styles.pillarIndex}>{pillar.num}</span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDetail}>{pillar.detail}</p>
                </div>
                <div className={styles.pillarRule} data-pillar-rule="" />
              </div>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      {/* 5. 7 CORE SECTORS SERVED — SCANNABLE EDITORIAL GRID (NO SCROLL HIJACK) */}
      {!onlySection || onlySection === "sectors" ? (
      <section
        className={styles.sectorsSection}
        id="sectors"
        data-theme="night"
        data-studio="design"
        data-chapter="sectors"
        data-sectors-section=""
        aria-labelledby="sectors-heading"
      >
        <div className={styles.sectorsHead} data-sectors-head="">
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

        <div className={styles.sectorsGrid} data-sectors-grid="">
          {(about.sectorsSection.cards || SECTOR_CARDS).map((card, idx) => (
            <Link
              key={`${card.id}-${idx}`}
              href={`/projects?sector=${card.sector}#archive`}
              className={styles.sectorCard}
              data-sector-card=""
              {...mobileAspectAttrs(card.mobileAspect)}
            >
              {card.image ? (
                <Image width={1600} height={1067} sizes="(max-width: 767px) 100vw, 50vw"
                  src={card.image}
                  alt={card.alt}
                  className={styles.sectorCardImg}
                  data-sector-img=""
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
      ) : null}

      {/* 6. SIX-STAGE TURNKEY DELIVERY METHODOLOGY */}
      {!onlySection || onlySection === "methodology" ? (
      <section
        className={styles.methodology}
        id="methodology"
        data-theme="paper"
        data-studio="design"
        data-methodology-section=""
      >
        <div className={styles.methodologyHead} data-methodology-head="">
          <div>
            <span className={styles.chapterTag}>{about.methodology.tag}</span>
            <h2 className={styles.pillarsHeading}>{about.methodology.heading}</h2>
          </div>
          <p className={styles.methodologyIntro}>{about.methodology.intro}</p>
        </div>

        <div className={styles.stagesGrid} data-stages-grid="">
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
      ) : null}

      {/* 7. TWO DEDICATED IN-HOUSE FACTORIES + LOCATIONS DIRECTORY */}
      {!onlySection || onlySection === "manufacturing" ? (
      <section
        className={styles.factories}
        id="factories"
        data-theme="night"
        data-studio="construction"
        data-factories-section=""
      >
        <div className={styles.factoriesGrid}>
          <div className={styles.collageWrap} data-collage-wrap="">
            <figure
              className={styles.collageMain}
              data-collage-main=""
              {...mobileAspectAttrs(about.manufacturing.imageMainMobileAspect)}
            >
              <Image sizes="(max-width: 767px) 100vw, 50vw"
                src={about.manufacturing.imageMain}
                alt={about.manufacturing.imageMainAlt}
                width={1080}
                height={720}
                loading="lazy"
              />
            </figure>
            <figure
              className={styles.collageInset}
              data-collage-inset=""
              {...mobileAspectAttrs(about.manufacturing.imageInsetMobileAspect)}
            >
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

            <div className={styles.specLedger} data-spec-ledger="">
              {(about.manufacturing.specs || FACTORY_SPECS).map((spec, idx) => (
                <div key={`${spec.key}-${idx}`} className={styles.specRow} data-spec-row="">
                  <span className={styles.specKey}>{spec.key}</span>
                  <span className={styles.specVal}>{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.locationsGrid} data-locations-grid="" aria-label="Offices and factory addresses">
          {about.manufacturing.locations.map((loc, idx) => (
            <div key={`${loc.title}-${idx}`} className={styles.locationCol} data-location-col="">
              <h3 className={styles.locationTitle}>{loc.title}</h3>
              <p className={styles.locationCopy}>{loc.sharedContact ? [cms.footer_contact.email, cms.footer_contact.phone, cms.footer_contact.hours].filter(Boolean).join(" · ") : loc.copy}</p>
            </div>
          ))}
        </div>

        <div className={styles.closingBand} data-closing-band="">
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
              href={`tel:${cms.footer_contact.phone.replace(/[^+\d]/g, "")}`}
              className={styles.linkUnderline}
            >
              Call {cms.footer_contact.phone}
            </a>
            <Link href="/projects" className={styles.linkUnderline}>
              Explore our projects
            </Link>
          </div>
        </div>
      </section>
      ) : null}
    </div>
  );
}
