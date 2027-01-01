"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DISCIPLINE_ICONS } from "@/lib/discipline-icons";
import { mobileAspectAttrs } from "@/lib/mobile-aspect";
import { useCms } from "@/components/providers/CmsProvider";
import { RollText } from "@/components/ui/RollText";
import { HopText } from "@/components/ui/HopText";

gsap.registerPlugin(ScrollTrigger);

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function DepartmentsSection({
  previewStatic = false,
}: {
  previewStatic?: boolean;
}) {
  const { cms } = useCms();
  const departments = cms.home_departments;
  const runRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const rememberServicesScroll = () => {
    try {
      sessionStorage.setItem("kbp-services-return-y", String(window.scrollY));
    } catch {
      // Storage may be unavailable in private browsing.
    }
  };

  useEffect(() => {
    const run = runRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!run || !pin || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || previewStatic) {
      run.classList.add("is-v");
      return;
    }

    run.classList.remove("is-h", "is-v", "is-live");
    const panels = Array.from(track.querySelectorAll<HTMLElement>(".hpanel"));
    const pics = panels.map((p) => p.querySelector<HTMLElement>(".world-img-in"));
    const cols = departments.map((d) => hexToRgb(d.paperColor));

    const n = panels.length;
    if (n === 0) return;
    if (n === 1) {
      run.classList.add("is-v");
      track.style.transform = "";
      return;
    }
    run.classList.add("is-h");
    const dw = n > 5 ? 0.55 : 0.9;
    const mv = n > 5 ? 0.55 : 0.9;
    const ed = n > 5 ? 0.4 : 0.55;
    const segs: { hold: boolean; len: number; x: number }[] = [];
    let total = 0;
    for (let si = 0; si < n; si++) {
      segs.push({ hold: true, len: si === 0 || si === n - 1 ? ed : dw, x: si });
      if (si < n - 1) segs.push({ hold: false, len: mv, x: si });
    }
    segs.forEach((sg) => {
      total += sg.len;
    });

    const plateau = (p: number) => {
      const at = p * total;
      let acc = 0;
      for (let k = 0; k < segs.length; k++) {
        const sg = segs[k];
        if (at <= acc + sg.len || k === segs.length - 1) {
          if (sg.hold) return sg.x / (n - 1);
          const f = Math.min(1, Math.max(0, (at - acc) / sg.len));
          return (sg.x + f * f * (3 - 2 * f)) / (n - 1);
        }
        acc += sg.len;
      }
      return 1;
    };

    const o = { x: 0 };
    let w = window.innerWidth;
    let live = false;
    let prevIdx = 0;

    const tr = (v: string, unit: string) =>
      live ? `translate3d(${v}${unit},0,0)` : `translate(${v}${unit},0)`;

    const render = () => {
      const off = -o.x * w;
      track.style.transform = tr(off.toFixed(1), "px");

      const idx = Math.round(o.x);
      if (idx !== prevIdx) {
        prevIdx = idx;
        setActiveIndex(idx);
      }

      const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
      panels.forEach((p, i) => {
        const d = (i * w + off) / w;
        const absD = Math.abs(d);
        const focus = Math.max(0, Math.min(1, (absD - 0.08) / 0.65));
        const pic = pics[i];
        if (pic) pic.style.transform = tr((-d * 10).toFixed(2), "%");
        if (!isMobile) {
          p.style.setProperty("--dept-blur", `${(focus * 14).toFixed(2)}px`);
        }
        p.style.setProperty("--dept-scale", (1 + focus * 0.065).toFixed(4));
        p.style.setProperty("--dept-op", (1 - focus * 0.36).toFixed(3));
        p.classList.toggle("is-in", absD < 0.44);
      });

      const xClamped = Math.max(0, Math.min(n - 1, o.x));
      const ci = Math.min(n - 2, Math.floor(xClamped));
      const cf = xClamped - ci;
      const ca = cols[ci] || cols[ci - 1];
      const cb = cols[ci + 1] || ca;
      if (ca && cb) {
        pin.style.setProperty(
          "--dept-bg",
          `rgb(${ca.map((v, k) => Math.round(v + (cb[k] - v) * cf)).join(",")})`
        );
      }

      window.dispatchEvent(new CustomEvent("hrun:update"));
    };

    const fit = () => {
      w = window.innerWidth;
      render();
    };
    render();
    window.addEventListener("resize", fit);

    const io = new IntersectionObserver(
      (entries) => {
        live = Boolean(entries[0]?.isIntersecting);
        run.classList.toggle("is-live", live);
        render();
      },
      { rootMargin: "50% 0px 50% 0px" }
    );
    io.observe(run);

    const tw = gsap.to(o, {
      x: n - 1,
      ease: plateau,
      onUpdate: render,
      scrollTrigger: {
        trigger: run,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * total)}`,
        pin,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: fit,
      },
    });

    const isMobileMotion = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const enterFocus = isMobileMotion
      ? null
      : gsap.fromTo(
          track,
          { filter: "blur(14px)", opacity: 0.72 },
          {
            filter: "blur(0px)",
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: run,
              start: "top 86%",
              end: "top 14%",
              scrub: true,
            },
          }
        );

    const onFocusIn = (e: FocusEvent) => {
      const st = tw.scrollTrigger;
      const panel = (e.target as HTMLElement | null)?.closest(".hpanel");
      if (!st || !panel) return;
      const i = panels.indexOf(panel as HTMLElement);
      if (i < 0 || Math.abs(o.x - i) < 0.02) return;
      let acc = 0;
      let at = i / Math.max(1, n - 1);
      for (const sg of segs) {
        if (sg.hold && sg.x === i) {
          at = (acc + sg.len / 2) / total;
          break;
        }
        acc += sg.len;
      }
      const y = Math.round(st.start + (st.end - st.start) * at);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y, { duration: 0.9 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    };
    run.addEventListener("focusin", onFocusIn);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
      run.removeEventListener("focusin", onFocusIn);
      tw.scrollTrigger?.kill();
      tw.kill();
      enterFocus?.scrollTrigger?.kill();
      enterFocus?.kill();
      track.style.transform = "";
      run.classList.remove("is-h", "is-v", "is-live");
    };
  }, [departments, previewStatic]);

  return (
    <section
      ref={runRef}
      className="hrun hrun-depts"
      id="departments"
      data-hrun=""
      data-chapter="departments"
      data-bed="play"
      aria-label="Our six services"
    >
      <div ref={pinRef} className="hrun-pin">
        <h2 className="label dch-kicker">{cms.home_copy.departmentsKicker || "Our six services"}</h2>
        <div ref={trackRef} className="hrun-track">
          {departments.map((dept, index) => {
            const Icon =
              DISCIPLINE_ICONS[dept.icon || dept.id] ??
              DISCIPLINE_ICONS["space-planning"];
            const serviceHref = `/services/${encodeURIComponent(dept.id)}`;
            return (
              <article
                key={`${dept.id}-${index}`}
                className={`hpanel dch ${index === 0 ? "is-in" : ""}`}
                data-theme={dept.theme}
                data-studio="design"
                data-dept={dept.id}
                data-bed={dept.bed}
                style={{ "--paper": dept.paperColor } as React.CSSProperties}
                aria-label={dept.name}
              >
                <div className="dch-copy">
                  <p className="dch-n label">
                    <span className="dch-art" aria-hidden="true">
                      <Icon
                        size={20}
                        strokeWidth={1.35}
                        className={activeIndex >= index ? "is-drawn" : ""}
                      />
                    </span>
                    <span>{dept.number}</span>
                  </p>

                  <p className="dch-line">{dept.description}</p>

                  <Link
                    className="dch-open btn btn-fill"
                    href={serviceHref}
                    aria-label={dept.ctaLabel}
                    onClick={rememberServicesScroll}
                  >
                    <RollText text={dept.ctaLabel} />
                  </Link>
                </div>

                <Link
                  className="dch-img tilt"
                  href={serviceHref}
                  aria-label={`View ${dept.name}`}
                  onClick={rememberServicesScroll}
                  {...mobileAspectAttrs(dept.mobileAspect)}
                >
                  <span className="world-img-in">
                    {dept.image ? (
                      <img
                        src={dept.image}
                        width={dept.imageWidth}
                        height={dept.imageHeight}
                        alt={dept.imageAlt}
                        decoding="async"
                        loading="lazy"
                      />
                    ) : null}
                  </span>
                </Link>

                <h3 className="dch-name" aria-label={dept.name}>
                  <HopText text={dept.name} />
                </h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
