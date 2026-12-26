"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";

gsap.registerPlugin(ScrollTrigger);

export function DepartmentDrawer() {
  const { deptDrawer, closeDeptDrawer, openEnquiry } = useHpad();
  const { cms } = useCms();
  const dviewRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const dept = cms.home_departments.find((d) => d.id === deptDrawer.id) ?? null;

  useEffect(() => {
    const dview = dviewRef.current;
    const panel = panelRef.current;
    if (!dept || !dview || !panel) return;

    const from = deptDrawer.originRect ?? {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    };
    const clip = {
      t: from.top,
      r: from.right,
      b: from.bottom,
      l: from.left,
      rad: deptDrawer.originRect ? 4 : 0,
    };

    const setClip = () => {
      panel.style.setProperty("--t", `${clip.t.toFixed(1)}px`);
      panel.style.setProperty("--r", `${clip.r.toFixed(1)}px`);
      panel.style.setProperty("--b", `${clip.b.toFixed(1)}px`);
      panel.style.setProperty("--l", `${clip.l.toFixed(1)}px`);
      panel.style.setProperty("--rad", `${clip.rad.toFixed(1)}px`);
    };

    panel.scrollTop = 0;
    setClip();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      clip.t = 0;
      clip.r = 0;
      clip.b = 0;
      clip.l = 0;
      clip.rad = 0;
      setClip();
      dview.classList.add("is-open");
      closeBtnRef.current?.focus({ preventScroll: true });
      return;
    }

    if (heroImgRef.current) {
      gsap.fromTo(
        heroImgRef.current,
        { scale: 1.08, filter: "blur(12px)" },
        { scale: 1, filter: "blur(0px)", duration: 1.3, ease: "expo.out" }
      );
    }
    const tw = gsap.to(clip, {
      t: 0,
      r: 0,
      b: 0,
      l: 0,
      rad: 0,
      duration: 1.05,
      ease: "expo.inOut",
      onUpdate: setClip,
      onComplete: () => {
        dview.classList.add("is-open");
        closeBtnRef.current?.focus({ preventScroll: true });
      },
    });

    return () => {
      tw.kill();
      dview.classList.remove("is-open");
    };
  }, [dept, deptDrawer.originRect]);

  const handleClose = () => {
    const dview = dviewRef.current;
    const panel = panelRef.current;
    if (!dview || !panel || !dept) {
      closeDeptDrawer();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      closeDeptDrawer();
      return;
    }
    dview.classList.remove("is-open");
    const to = deptDrawer.originRect ?? {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    };
    const clip = { t: 0, r: 0, b: 0, l: 0, rad: 0 };
    const setClip = () => {
      panel.style.setProperty("--t", `${clip.t.toFixed(1)}px`);
      panel.style.setProperty("--r", `${clip.r.toFixed(1)}px`);
      panel.style.setProperty("--b", `${clip.b.toFixed(1)}px`);
      panel.style.setProperty("--l", `${clip.l.toFixed(1)}px`);
      panel.style.setProperty("--rad", `${clip.rad.toFixed(1)}px`);
    };
    gsap.to(panel, { scrollTop: 0, duration: 0.35, ease: "power2.out" });
    gsap.to(clip, {
      t: to.top,
      r: to.right,
      b: to.bottom,
      l: to.left,
      rad: 4,
      duration: 0.85,
      delay: 0.12,
      ease: "expo.inOut",
      onUpdate: setClip,
      onComplete: () => closeDeptDrawer(),
    });
  };

  if (!dept) return null;

  return (
    <div
      ref={dviewRef}
      className="dview"
      id="dview"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dview-title"
    >
      <div ref={panelRef} className="dview-panel" data-lenis-prevent="">
        <button
          ref={closeBtnRef}
          className="dview-close label"
          type="button"
          onClick={handleClose}
        >
          Close
        </button>

        <div className="dview-body">
          <div className="dv-hero">
            <div className="dv-hero-img">
              {dept.image ? (
                <img
                  ref={heroImgRef}
                  src={dept.image}
                  width={dept.imageWidth}
                  height={dept.imageHeight}
                  alt={`${dept.name} at KBP Interior Projects`}
                  decoding="async"
                />
              ) : null}
            </div>
            <div className="dv-head wrap">
              <span className="label">{dept.number.split("/")[0].trim()} / KBP INTERIOR PROJECTS</span>
              <h2 className="h2" id="dview-title">
                {dept.name}
              </h2>
              <p className="dv-line">{dept.description}</p>
            </div>
          </div>

          <div className="dv-strip wrap">
            {dept.gallery
              .filter((item) => Boolean(item.src))
              .map((item, idx) => (
                <figure key={`${item.src}-${idx}`}>
                  <img
                    src={item.src}
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    decoding="async"
                    loading="lazy"
                  />
                </figure>
              ))}
          </div>

          {dept.scopeItems?.length ? (
            <div className="dv-scope wrap">
              {dept.scopeTitle ? (
                <h3 className="label dv-scope-title">{dept.scopeTitle}</h3>
              ) : null}
              <ul className="dv-scope-list">
                {dept.scopeItems.map((item, idx) => (
                  <li key={`${item}-${idx}`}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="dv-foot wrap">
            <button
              className="btn btn-fill"
              type="button"
              onClick={() => {
                closeDeptDrawer();
                openEnquiry("design", "studio", dept.name);
              }}
            >
              {dept.enquireLabel}
            </button>
            {dept.drawerHref ? (
              <a
                className="btn btn-line"
                href={dept.drawerHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit KBP Visions
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
