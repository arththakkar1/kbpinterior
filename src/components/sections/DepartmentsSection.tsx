"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEPARTMENTS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { HpadPictogram } from "@/components/svg/HpadSymbols";
import { RollText } from "@/components/ui/RollText";
import { HopText } from "@/components/ui/HopText";
import { soundEngine } from "@/lib/sound-engine";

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

export function DepartmentsSection() {
  const { openDeptDrawer } = useHpad();
  const runRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const run = runRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!run || !pin || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      run.classList.add("is-v");
      return;
    }

    run.classList.add("is-h");
    const panels = Array.from(track.querySelectorAll<HTMLElement>(".hpanel"));
    const pics = panels.map((p) => p.querySelector<HTMLElement>(".world-img-in"));
    const cols = DEPARTMENTS.map((d) =>
      d.id === "visions" ? null : hexToRgb(d.paperColor)
    );

    const n = panels.length;
    const dw = 0.9;
    const mv = 0.9;
    const ed = 0.55;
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
        soundEngine.play("whoosh", { vol: 0.42, gap: 250 });
        prevIdx = idx;
        setActiveIndex(idx);
      }

      panels.forEach((p, i) => {
        const d = (i * w + off) / w;
        const pic = pics[i];
        if (pic) pic.style.transform = tr((-d * 12).toFixed(2), "%");
        p.classList.toggle("is-in", Math.abs(d) < 0.32);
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
    };
  }, []);

  return (
    <section
      ref={runRef}
      className="hrun hrun-depts"
      id="departments"
      data-hrun=""
      data-chapter="departments"
      data-bed="play"
      aria-label="Departments"
    >
      <div ref={pinRef} className="hrun-pin">
        <p className="label dch-kicker">Departments</p>
        <div ref={trackRef} className="hrun-track">
          {DEPARTMENTS.map((dept, index) => (
            <article
              key={dept.id}
              className={`hpanel dch ${index === 0 ? "is-in" : ""}`}
              data-theme={dept.theme}
              data-studio="design"
              data-dept={dept.id}
              data-bed={dept.bed}
              aria-label={dept.name}
            >
              <p className="dch-n label">
                <span className="dch-art">
                  <HpadPictogram
                    id={`hpad-${dept.id}`}
                    active={activeIndex >= index}
                    delay={0.15}
                  />
                </span>
                <span>{dept.number}</span>
              </p>

              <p className="dch-line">{dept.description}</p>

              <button
                className="dch-open btn btn-fill"
                type="button"
                aria-label={dept.ctaLabel}
                onClick={(e) =>
                  openDeptDrawer(dept.id, e.currentTarget.closest<HTMLElement>(".dch"))
                }
              >
                <RollText text={dept.ctaLabel} />
              </button>

              <button
                className="dch-img tilt"
                type="button"
                aria-label={dept.ctaLabel}
                onClick={(e) =>
                  openDeptDrawer(dept.id, e.currentTarget.closest<HTMLElement>(".dch"))
                }
              >
                <span className="world-img-in">
                  <img
                    src={dept.image}
                    width={dept.imageWidth}
                    height={dept.imageHeight}
                    alt={dept.imageAlt}
                    decoding="async"
                    loading="lazy"
                  />
                </span>
              </button>

              <h3 className="dch-name" aria-label={dept.name}>
                <HopText text={dept.name} />
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
